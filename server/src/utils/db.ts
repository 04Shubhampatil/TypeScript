import mongoose from "mongoose";
import 'dotenv/config'
const BDConnection = async (): Promise<void> => {
  try {
    const uri =process.env.MONGODB_URL;

    if (!uri) throw new Error("uri is fot found");

    await mongoose.connect(uri as string);

    console.log(`DB Connected Successfully `);
  } catch (error: any) {
    console.log(error.message);
    console.log("db connection failed");
    process.exit(1);
  }
};

BDConnection();
export default BDConnection;

