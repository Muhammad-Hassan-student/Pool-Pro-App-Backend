import mongoose from 'mongoose';
const { Schema } = mongoose;


const FriendRequestSchema = new Schema({
    from: { type: Schema.Types.ObjectId, ref: 'User' },
    to: { type: Schema.Types.ObjectId, ref: 'User' },
    status: { type: String, enum: ['pending', 'eccepted', 'rejected' ], default: 'pending'},
    createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('FriendRequest', FriendRequestSchema)