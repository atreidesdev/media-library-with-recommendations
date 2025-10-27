import { Router } from 'express';
import { usersService } from './users.service';

const router = Router();

router.get('/', async (req, res) => {
    const users = await usersService.getAllUsers();
    res.json(users);
});

router.get('/:id', async (req, res) => {
    const user = await usersService.getUserById(req.params.id);
    res.json(user);
});

export default router;
