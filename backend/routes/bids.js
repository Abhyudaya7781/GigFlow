import express from 'express';
import Bid from '../models/Bid.js';
import Gig from '../models/Gig.js';
import User from '../models/User.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.post('/', authenticate, async (req, res) => {
  try {
    const { gigId, message, price } = req.body;

    const gig = await Gig.findById(gigId);
    if (!gig) return res.status(404).json({ success: false, message: 'Gig not found' });

    if (gig.status !== 'open') return res.status(400).json({ success: false, message: 'Gig is not open' });

    if (gig.ownerId.toString() === req.userId)
      return res.status(400).json({ success: false, message: 'You cannot bid on your own gig' });

    const existing = await Bid.findOne({ gigId, freelancerId: req.userId });
    if (existing)
      return res.status(400).json({ success: false, message: 'You already bid on this gig' });

    const bid = await Bid.create({
      gigId,
      freelancerId: req.userId,
      message,
      price,
      status: 'pending'
    });

    res.status(201).json({ success: true, bid });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/:gigId', authenticate, async (req, res) => {
  try {
    const gig = await Gig.findById(req.params.gigId);
    if (!gig) return res.status(404).json({ success: false, message: 'Gig not found' });

    if (gig.ownerId.toString() !== req.userId)
      return res.status(403).json({ success: false, message: 'Not authorized' });

    const bids = await Bid.find({ gigId: gig._id })
      .populate('freelancerId', 'name email')
      .sort({ createdAt: -1 });

    const formatted = bids.map(b => ({
      _id: b._id,
      message: b.message,
      price: b.price,
      status: b.status,
      freelancerId: b.freelancerId._id,
      freelancerName: b.freelancerId.name,
      freelancerEmail: b.freelancerId.email
    }));

    res.json({ success: true, bids: formatted });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.patch('/:bidId/hire', authenticate, async (req, res) => {
  try {
    const bid = await Bid.findById(req.params.bidId);
    if (!bid) return res.status(404).json({ success: false, message: 'Bid not found' });

    const gig = await Gig.findById(bid.gigId);
    if (!gig) return res.status(404).json({ success: false, message: 'Gig not found' });

    if (gig.ownerId.toString() !== req.userId)
      return res.status(403).json({ success: false, message: 'You are not the owner of this gig' });

    if (gig.status !== 'open')
      return res.status(400).json({ success: false, message: 'Gig already assigned' });

    gig.status = 'assigned';
    await gig.save();

    bid.status = 'hired';
    await bid.save();

    await Bid.updateMany(
      { gigId: bid.gigId, _id: { $ne: bid._id } },
      { status: 'rejected' }
    );

    const io = req.app.get('io');
    io.to(bid.freelancerId.toString()).emit('hired', {
      message: `You have been hired for "${gig.title}"!`,
      gigId: gig._id,
      gigTitle: gig.title,
      timestamp: new Date()
    });

    res.json({ success: true, message: 'Freelancer hired successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

export default router;
