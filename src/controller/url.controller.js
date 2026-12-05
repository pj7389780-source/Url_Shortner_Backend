import urlModel from "../model/url.model.js";
import generateCode from '../util/generateCode.js'

export const createshortURLController = async (req, res) => {
  const { url } = req.body;
  if (!url) {
    return res.status(400).json({
      message: "Please enter a URL",
    });
  }
  if (
    url.startsWith("http://") == false &&
    url.startsWith("https://") == false
  ) {
    return res.status(400).json({
      message: "Please enter a valid URL starting with http:// or https://",
    });
  }
  if (url.length > 2048) {
    return res.status(400).json({
      message: "URL is too long",
    });
  }
  let shortCode = generateCode();
  const checkShortCode = async () => {
    let isValid = true;

    while (isValid) {
      const existingCode = await urlModel.findOne({ shortCode });
      if (!existingCode) {
        isValid = false;
      } else {
        shortCode = generateCode();
      }
    }
    return shortCode;
  };
  checkShortCode()
  const newURL = await urlModel.create({
    originalUrl: url,
    shortCode,
  });
  res.status(201).json({
    message: "created",
  });
};
export const getallURLController = async (req, res) => {
  const urls = await urlModel.find();
  res.status(200).json({
    message: "URls fetched successfully",
    data: {
      urls,
    },
  });
};
export const redirectController = async (req, res) => {
  const { shortCode } = req.params;
  const URL = await urlModel.findOne({
    shortCode,
  });
  if (!URL) {
    return res.status(404).json({
      message: "URL not found",
    });
  }
  res.redirect(URL.originalUrl);
  await urlModel.findOneAndUpdate(
    {
      shortCode,
    },
    {
      $inc: {
        clicks: 1,
      },
    },
  );
};
export const deleteURLController = async (req, res) => {
  const { id } = req.params;
  const url = await urlModel.findById(id);
  if(!url){
    res.status(404).json({
      message:"URL not found"
    })
  }
  await urlModel.findByIdAndDelete(id);
  res.status(200).json({
    message:"URL deleted successfully",
  })
};