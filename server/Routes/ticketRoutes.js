const express = require("express");
const { createTicket, getMyTickets } = require("../controller/ticketControler");
const protect = require("../middlewear/authMIddlerwear");
const router = express.Router();

router.post("/", protect, createTicket);
router.get("/", protect, getMyTickets);

module.exports = router;
