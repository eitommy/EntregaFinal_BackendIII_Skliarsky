import app, { connectDB } from './app.js';

const PORT = process.env.PORT || 8081;

try {
    await connectDB();
    app.listen(PORT, () => {
        console.log(`AdoptMe API listening on port ${PORT}`);
        console.log(`Swagger: http://localhost:${PORT}/docs`);
    });
} catch (error) {
    console.error('Could not connect to MongoDB:', error.message);
    process.exit(1);
}
