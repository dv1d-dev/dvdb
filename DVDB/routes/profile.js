const express = require('express');
const router = express.Router();
const authenticateToken = require("../middleware/authMiddleware");
const userController = require("../controllers/userController");
const walletController = require("../controllers/walletController");
const requestController = require("../controllers/requestController");

//-- Profile routes --//

router.get('/:id', authenticateToken, userController.getUserById);
router.put('/:id', authenticateToken, userController.update)
router.get('/:id/wallets', authenticateToken, userController.getWallets);
router.get('/:id/transactions', authenticateToken, userController.getTransactions);
router.get('/:id/requests', authenticateToken, userController.getRequests);

//-- Wallet routes --//

router.post('/:id/wallets', authenticateToken, walletController.createWallet);
router.get('/wallets/:walletId', authenticateToken, walletController.getWallet);
router.get('/wallets/:walletId/user', authenticateToken, userController.getUserByWalletId);
router.get('/wallets/:walletId/transactions', authenticateToken, walletController.getTransactions);
router.post('/wallets/:walletId/transactions', authenticateToken, walletController.addTransaction);
router.put('/wallets/:walletId', authenticateToken, walletController.updateWallet);
router.delete('/wallets/:walletId', authenticateToken, walletController.deleteWallet);

//-- Request routes --//
router.post('/requests/:wallet_from_id', authenticateToken, requestController.add);
router.get('/requests/:id', authenticateToken, requestController.get);
router.delete('/requests/:id', authenticateToken, requestController.delete);

module.exports = router;