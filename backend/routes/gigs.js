import express from 'express';
import Gig from '../models/Gig.js';
import Bid from '../models/Bid.js';
import User from '../models/User.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();


router.get('/', authenticate, async (req, res) => {
  try {
    const { search } = req.query;
    let query = {};
    
    if (search) {
      query = {
        $or: [
          { title: { $regex: search, $options: 'i' } },
          { description: { $regex: search, $options: 'i' } }
        ]
      };
    }
    
    const gigs = await Gig.find(query)
      .populate('ownerId', 'name email')
      .sort({ createdAt: -1 });
    
  
    const gigsWithDetails = await Promise.all(
      gigs.map(async (gig) => {
        const bidCount = await Bid.countDocuments({ gigId: gig._id });
        return {
          _id: gig._id,
          title: gig.title,
          description: gig.description,
          budget: gig.budget,
          status: gig.status,
          ownerName: gig.ownerId.name,
          ownerEmail: gig.ownerId.email,
          isOwner: gig.ownerId._id.toString() === req.userId,
          bidCount,
          createdAt: gig.createdAt
        };
      })
    );
    
    res.json({
      success: true,
      gigs: gigsWithDetails
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch gigs',
      error: error.message
    });
  }
});


router.post('/', authenticate, async (req, res) => {
  try {
    const { title, description, budget } = req.body;
    
    const gig = await Gig.create({
      title,
      description,
      budget,
      ownerId: req.userId
    });
    
    res.status(201).json({
      success: true,
      gig
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to create gig',
      error: error.message
    });
  }
});

export default router;