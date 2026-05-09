// controllers/aiController.js — Mock AI assistant responses
// Uses keyword matching to provide relevant template responses

// @desc    Generate AI response based on user prompt
// @route   POST /api/ai/generate
const generateResponse = async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt || prompt.trim() === '') {
      return res.status(400).json({ message: 'Please provide a prompt' });
    }

    const lowerPrompt = prompt.toLowerCase();

    let response = '';

    // ─── Delivery Update Messages ──────────────────────────
    if (lowerPrompt.includes('delivery update') || lowerPrompt.includes('shipment update')) {
      response =
        'Dear Customer,\n\nWe are pleased to inform you that your shipment is currently out for delivery. Our driver is en route and your package is expected to arrive within the next 2-3 hours.\n\nIf you have any questions, please don\'t hesitate to contact us.\n\nBest regards,\nMini Transport CRM Team';
    }
    // ─── Delivery Summary ──────────────────────────────────
    else if (lowerPrompt.includes('delivery summary') || lowerPrompt.includes('summary')) {
      response =
        '📦 Delivery Summary Report\n\n• Total Active Deliveries: 12\n• Deliveries Completed Today: 5\n• Deliveries In Transit: 4\n• Pending Deliveries: 3\n\n✅ On-time delivery rate: 94%\n⏱️ Average delivery time: 2.5 hours\n\nAll operations are running smoothly. No delays reported.';
    }
    // ─── Customer Reply ────────────────────────────────────
    else if (lowerPrompt.includes('customer reply') || lowerPrompt.includes('reply to customer')) {
      response =
        'Dear Valued Customer,\n\nThank you for reaching out to us. We appreciate your business and want to assure you that we are committed to providing the best transport service.\n\nWe have reviewed your concern and our team is working on it. You can expect a resolution within 24 hours.\n\nThank you for your patience and trust in our services.\n\nWarm regards,\nCustomer Support Team\nMini Transport CRM';
    }
    // ─── Delivery Message ──────────────────────────────────
    else if (lowerPrompt.includes('delivery message') || lowerPrompt.includes('out for delivery')) {
      response =
        'Your shipment is out for delivery and will arrive shortly. Our driver will contact you before arrival. Please ensure someone is available to receive the package. Thank you for choosing our transport service!';
    }
    // ─── Driver Instructions ───────────────────────────────
    else if (lowerPrompt.includes('driver instruction') || lowerPrompt.includes('driver message')) {
      response =
        'Hi Driver,\n\nPlease note the following instructions for today\'s delivery:\n\n1. Pick up the package from the warehouse at 9:00 AM\n2. Verify package condition before loading\n3. Follow the designated route\n4. Contact the customer 30 minutes before arrival\n5. Collect delivery confirmation signature\n\nDrive safely!\n— Dispatch Team';
    }
    // ─── Invoice / Billing ─────────────────────────────────
    else if (lowerPrompt.includes('invoice') || lowerPrompt.includes('billing')) {
      response =
        'INVOICE\n━━━━━━━━━━━━━━━━━━━━━━\nInvoice #: INV-2026-0042\nDate: ' + new Date().toLocaleDateString() + '\n\nService: Transport & Delivery\nFrom: Warehouse A\nTo: Customer Location\n\nBase Charge: ₹500.00\nDistance Charge: ₹250.00\nHandling Fee: ₹50.00\n━━━━━━━━━━━━━━━━━━━━━━\nTotal: ₹800.00\n\nPayment Due: 15 days from invoice date\nThank you for your business!';
    }
    // ─── Default / General Response ────────────────────────
    else {
      response =
        'Thank you for your query! Here are some things I can help you with:\n\n• "Generate delivery update message" — Create a delivery status message for customers\n• "Generate delivery summary" — Get a summary of delivery operations\n• "Generate customer reply" — Draft a professional reply to a customer\n• "Generate driver instructions" — Create instructions for drivers\n• "Generate invoice" — Create a sample invoice\n\nFeel free to ask me anything related to your transport business!';
    }

    // Simulate a small delay to feel more natural
    setTimeout(() => {
      res.json({ response });
    }, 500);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { generateResponse };
