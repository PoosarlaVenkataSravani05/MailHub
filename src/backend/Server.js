const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const nodemailer = require("nodemailer");
const multer = require("multer");
const path = require("path");

const User = require("./models/User");
const Email = require("./models/Email");

const app = express();

app.use(cors());
app.use(express.json());

/* ========================
   📂 FILE UPLOAD (MULTER)
======================== */

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

app.use("/uploads", express.static("uploads"));

/* ========================
   📦 EMAIL TRANSPORTER
======================== */

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "poosarlavenkatasravani05@gmail.com",
    pass: "cfjn tpww lsrs zxtb",
  },
});

/* ========================
   🔗 DATABASE
======================== */

mongoose
  .connect("mongodb://127.0.0.1:27017/mailapp")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

/* ========================
   👤 AUTH
======================== */

app.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;

  const exists = await User.findOne({ email });
  if (exists) return res.json({ message: "User exists" });

  const user = new User({ name, email, password });
  await user.save();

  res.json({ message: "Signup successful" });
});

app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email, password });
  if (!user) return res.json({ message: "Invalid credentials" });

  res.json({ message: "Login successful", user });
});

/* ========================
   👤 UPDATE PROFILE
======================== */

app.put("/update-profile/:id", upload.single("image"), async (req, res) => {
  const { name, email } = req.body;

  const updateData = { name, email };

  if (req.file) {
    updateData.profileImage = req.file.filename;
  }

  const user = await User.findByIdAndUpdate(req.params.id, updateData, {
    new: true,
  });

  res.json(user);
});

/* ========================
   📩 SEND EMAIL
======================== */

app.post("/send", upload.single("file"), async (req, res) => {
  const { from, to, subject, message } = req.body;

  try {
    // ✅ REAL EMAIL
    await transporter.sendMail({
      from: `"${from}" <poosarlavenkatasravani05@gmail.com>`,
      to,
      subject,
      text: message,
    });

    // 📎 ATTACHMENT (optional)
    let attachmentData = null;
    if (req.file) {
      attachmentData = {
        fileName: req.file.filename,
        fileType: req.file.mimetype,
      };
    }

    // 📤 SENT
    await new Email({
      from,
      to,
      subject,
      message,
      type: "sent",
      isRead: true,
      attachment: attachmentData,
    }).save();

    // 📥 INBOX
    await new Email({
      from,
      to,
      subject,
      message,
      type: "inbox",
      isRead: false,
      attachment: attachmentData,
    }).save();

    res.json({ message: "Mail sent successfully ✅" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Email failed ❌" });
  }
});

/* ========================
   📥 INBOX
======================== */

app.get("/inbox/:email", async (req, res) => {
  const emails = await Email.find({
    to: req.params.email,
    type: "inbox",
  }).sort({ createdAt: -1 });

  res.json(emails);
});

/* ========================
   📤 SENT
======================== */

app.get("/sent/:email", async (req, res) => {
  const emails = await Email.find({
    from: req.params.email,
    type: "sent",
  }).sort({ createdAt: -1 });

  res.json(emails);
});

/* ========================
   📝 DRAFT
======================== */

app.post("/draft", async (req, res) => {
  const { from, to, subject, message } = req.body;

  await new Email({
    from,
    to,
    subject,
    message,
    type: "draft",
    isDraft: true,
  }).save();

  res.json({ message: "Draft saved ✅" });
});

app.get("/draft/:email", async (req, res) => {
  const drafts = await Email.find({
    from: req.params.email,
    type: "draft",
  }).sort({ createdAt: -1 });

  res.json(drafts);
});

/* ========================
   ⭐ STAR
======================== */

app.put("/star/:id", async (req, res) => {
  const email = await Email.findById(req.params.id);
  email.isStarred = !email.isStarred;
  await email.save();

  res.json({ message: "Star updated ⭐" });
});

/* ========================
   👁 READ
======================== */

app.put("/read/:id", async (req, res) => {
  await Email.findByIdAndUpdate(req.params.id, { isRead: true });
  res.json({ message: "Marked as read" });
});

/* ========================
   🗑 DELETE
======================== */

app.delete("/delete/:id", async (req, res) => {
  await Email.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted 🗑" });
});

/* ======================== */

app.listen(5000, () => {
  console.log("Server running on port 5000 🚀");
});