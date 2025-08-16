import dotenv from 'dotenv';
dotenv.config();
import cors from 'cors';
import express from 'express';
import { simpleGit } from 'simple-git';
import { generateId } from './genRandomId.js';
const app = express();
const port = process.env.PORT;
//const homeDir = os.homedir();
const git = simpleGit();
app.use(cors());
app.use(express.json());
app.post('/clone', async (req, res) => {
    const repoUrl = req.body.repoUrl;
    const id = generateId();
    await git.clone(repoUrl, `out/${id}`);
    res.json({
        id: id,
    });
});
app.listen(port, () => {
    console.log(`Server is listening on port ${port}`);
});
//# sourceMappingURL=index.js.map