import Payment from "../models/Payment.js";
import Subscription from "../models/Subscription.js";

export const getAdminStats = async (req, res) => {
  try {
    const totalRevenue = await Payment.aggregate([{ $group: { _id: null, total: { $sum: "$amount" } } }]);
    const totalSubscriptions = await Subscription.countDocuments();

    res.json({
      totalRevenue: totalRevenue[0]?.total || 0,
      totalSubscriptions,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
