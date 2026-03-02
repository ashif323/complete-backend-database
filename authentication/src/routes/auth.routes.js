const express = require('express')
const authController = require('../controller/auth.controller')


const router = express().router

router.post("/register", authController.registerUser)



module.exports = router