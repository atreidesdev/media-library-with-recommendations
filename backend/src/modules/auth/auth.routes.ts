import { Router } from 'express';
import { authService } from './auth.service';

const router = Router();

router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await authService.login(email, password);
        res.json({ user });
    } catch (error) {
        res.status(400).json({ error: 'Login failed' });
    }
});

router.post('/register', async (req, res) => {
    try {
        const user = await authService.register(req.body);
        res.status(201).json({ user });
    } catch (error) {
        res.status(400).json({ error: 'Registration failed' });
    }
});

export default router;
