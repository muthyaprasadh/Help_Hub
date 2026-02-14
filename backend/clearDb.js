require('dotenv').config();
const mongoose = require('mongoose');

async function clearDatabase() {
    try {
        if (!process.env.MONGODB_URI) {
            throw new Error('MONGODB_URI is not defined in .env');
        }

        console.log('Connecting to MongoDB...');
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected successfully!');

        const db = mongoose.connection.db;
        const collections = await db.collections();

        if (collections.length === 0) {
            console.log('No collections found to clear.');
        } else {
            for (let collection of collections) {
                const countBefore = await collection.countDocuments();
                console.log(`Clearing collection: ${collection.collectionName} (${countBefore} documents)...`);
                await collection.deleteMany({});
                const countAfter = await collection.countDocuments();
                console.log(`Cleared ${collection.collectionName}. Now has ${countAfter} documents.`);
            }
        }

        console.log('All database info has been cleared.');
        process.exit(0);
    } catch (error) {
        console.error('Error clearing database:', error);
        process.exit(1);
    }
}

clearDatabase();
