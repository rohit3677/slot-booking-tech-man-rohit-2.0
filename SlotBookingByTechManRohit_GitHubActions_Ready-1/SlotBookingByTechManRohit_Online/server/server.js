require("dotenv").config();
const express=require("express"), cors=require("cors"), jwt=require("jsonwebtoken"), Database=require("better-sqlite3");
const app=express(); app.use(cors()); app.use(express.json({limit:"32kb"}));
const db=new Database("sms.sqlite"); db.pragma("journal_mode=WAL");
db.exec(`CREATE TABLE IF NOT EXISTS sms(id INTEGER PRIMARY KEY AUTOINCREMENT,device_name TEXT NOT NULL,sender TEXT NOT NULL,message TEXT NOT NULL,received_at TEXT NOT NULL);`);
const PORT=Number(process.env.PORT||8080), ADMIN_ID=process.env.ADMIN_ID||"techman", ADMIN_PASSWORD=process.env.ADMIN_PASSWORD||"CHANGE_ME", JWT_SECRET=process.env.JWT_SECRET||"CHANGE_ME", DEVICE_TOKEN=process.env.DEVICE_TOKEN||"CHANGE_ME";
function adminAuth(req,res,next){const h=req.headers.authorization||"", t=h.startsWith("Bearer ")?h.slice(7):"";try{req.admin=jwt.verify(t,JWT_SECRET);if(req.admin.role!=="admin")throw 0;next()}catch{res.status(401).json({error:"Unauthorized"})}}
function deviceAuth(req,res,next){if(req.headers["x-device-token"]!==DEVICE_TOKEN)return res.status(401).json({error:"Invalid device token"});next()}
app.get("/api/health",(req,res)=>res.json({ok:true,service:"Slot Booking By Tech Man Rohit"}));
app.post("/api/auth/login",(req,res)=>{const {adminId,password}=req.body||{};if(adminId!==ADMIN_ID||password!==ADMIN_PASSWORD)return res.status(401).json({error:"Invalid Admin ID or password"});res.json({token:jwt.sign({sub:ADMIN_ID,role:"admin"},JWT_SECRET,{expiresIn:"12h"})})});
app.post("/api/sms",deviceAuth,(req,res)=>{const {deviceName,sender,message,receivedAt}=req.body||{};if(!deviceName||!sender||!message)return res.status(400).json({error:"deviceName, sender and message are required"});const r=db.prepare("INSERT INTO sms(device_name,sender,message,received_at) VALUES(?,?,?,?)").run(String(deviceName).slice(0,100),String(sender).slice(0,100),String(message).slice(0,10000),receivedAt||new Date().toISOString());res.json({ok:true,id:r.lastInsertRowid})});
app.get("/api/sms",adminAuth,(req,res)=>{const limit=Math.min(Math.max(Number(req.query.limit||100),1),500);res.json({sms:db.prepare("SELECT id,device_name,sender,message,received_at FROM sms ORDER BY id DESC LIMIT ?").all(limit)})});
app.listen(PORT,"0.0.0.0",()=>console.log(`Server listening on ${PORT}`));
