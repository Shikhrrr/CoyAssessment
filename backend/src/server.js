import { config } from './core/config.js';
import { createDatabase } from './core/db.js';
import { seedProfiles } from './db/seed.js';
import { createApp } from './app.js';

// Initialize DB, seed profiles if empty, and start server
const db = createDatabase();
seedProfiles(db);

const app = createApp(db);
app.listen(config.port, () => {
  console.log(`Coy backend listening on http://localhost:${config.port}`);
});
