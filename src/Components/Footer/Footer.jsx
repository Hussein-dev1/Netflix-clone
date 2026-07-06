import React from "react";
import youtube_icon from "./../../assets/youtube_icon.png";
import instagram_icon from "./../../assets/instagram_icon.png";
import twitter_icon from "./../../assets/twitter_icon.png";
import facebook_icon from "./../../assets/facebook_icon.png";

export default function Footer() {
  return (
    <footer className="w-full px-[6%] py-10 flex justify-center">
      <div>
        <div className="flex gap-4 mt-5 mb-10">
          <img src={youtube_icon} alt="" className="w-7" />
          <img src={instagram_icon} alt="" className="w-7" />
          <img src={twitter_icon} alt="" className="w-7" />
          <img src={facebook_icon} alt="" className="w-7" />
        </div>

        <div className="grid grid-cols-2  gap-10 mb-8  sm:grid-cols-4">
          <div className="space-y-3">
            <p>Audio Description</p>
            <p>Investor Relations</p>
            <p>Legal Notices</p>
          </div>

          <div className="space-y-3">
            <p>Gift Cards</p>
            <p>Terms of Use</p>
            <p>Corporate Information</p>
          </div>

          <div className="space-y-3">
            <p>Help Center</p>
            <p>Privacy Policy</p>
            <p>Terms of Use</p>
          </div>

          <div className="space-y-3">
            <p>Media Centre</p>
            <p>Privacy</p>
            <p>Contact Us</p>
          </div>
        </div>

        <p className="text-sm text-gray-400">
          © 1997-2023 Your Netflix Inc
        </p>

      </div>
    </footer>
  );
}