const mongoose = require("mongoose");

const user = new mongoose.Schema({
    username: {type: String, required: true, unique: true},
    email: {type: String, required: true, unique: true},
    password: {type: String, required: true},
    address: {type: String, required: true},
    avatar: {type: String, default:"https://in.images.search.yahoo.com/yhs/view;_ylt=AwrKAHiaOVpp3iAnUkMO9olQ;_ylu=c2VjA3NyBHNsawNpbWcEb2lkAzg2ZGE3NDQzNjk4YmM0NGFmYjFlODI1M2U1NTRiNDljBGdwb3MDNzAEaXQDYmluZw--?back=https%3A%2F%2Fin.images.search.yahoo.com%2Fyhs%2Fsearch%3Fp%3Dperson%2Bimage%2Bicon%26ei%3DUTF-8%26type%3Dtype80160-268496504%26fr%3Dyhs-sz-002%26hsimp%3Dyhs-002%26hspart%3Dsz%26param1%3D642522792%26nost%3D1%26tab%3Dorganic%26ri%3D70&w=1920&h=1920&imgurl=static.vecteezy.com%2Fsystem%2Fresources%2Fpreviews%2F007%2F167%2F661%2Foriginal%2Fuser-blue-icon-isolated-on-white-background-free-vector.jpg&rurl=https%3A%2F%2Far.inspiredpencil.com%2Fpictures-2023%2Fblue-person-icon&size=114KB&p=person+image+icon&oid=86da7443698bc44afb1e8253e554b49c&fr2=&fr=yhs-sz-002&tt=Blue+Person+Icon&b=61&ni=160&no=70&ts=&tab=organic&sigr=0R7J58RzGylD&sigb=HTmU3lI6JoGg&sigi=psdLWuURJub_&sigt=6vqClWldk2Qf&.crumb=e.SLUh6P0mK&fr=yhs-sz-002&hsimp=yhs-002&hspart=sz&type=type80160-268496504&param1=642522792"},
    role: {type: String, default: "user", enum: ["user", "admin"]},
    //favourites: {type: mongoose.Types.ObjectId, ref:"books"},
    //cart: {type: mongoose.Types.ObjectId, ref:"books"},
    favourites: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Book",
    },
  ], 
    cart: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Book",
    },
  ],
    orders: {type: mongoose.Types.ObjectId, ref:"orders"},
}, {timestamps: true} );

module.exports = mongoose.model("user", user);