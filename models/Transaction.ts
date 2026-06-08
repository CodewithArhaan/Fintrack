import mongoose from 'mongoose';

const TransactionSchema = new mongoose.Schema({
  type: { type: String, required: true },  //income or expense
  amount: { type: Number, required: true,},
  category: { type: String, required: true,},
  account: { type: String, required: true,},
  date: { type: Date  , required: true,},
  note: { type: String, required: true },
  userId: { type: String, required: true },
  userName: { type: String },
},

{
    timestamps:true
}

);

const Transaction = mongoose.models.Transaction || mongoose.model('Transaction', TransactionSchema);

export default Transaction;   