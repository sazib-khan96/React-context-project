import React from "react";
import { useNavigate } from "react-router";

const Condition = () => {
    const navigation = useNavigate()
    const gobackHandle = () => {
        navigation(-1)
    }
  return (
    <div>
      <p>
        Terms & Conditions Welcome to our website. By accessing and using our
        website, you agree to follow these Terms & Conditions. You must provide
        accurate information when creating an account and keep your login
        credentials secure. You are responsible for all activities performed
        through your account. We respect your privacy and take reasonable steps
        to protect your personal information. Users must not use our website for
        any illegal or unauthorized activities. We reserve the right to update,
        modify, or change these Terms & Conditions at any time without prior
        notice. By continuing to use our website, you accept any changes to
        these terms. If you have any questions or concerns, please contact us.
      </p>
      <button onClick={gobackHandle} className="p-3 bg-amber-500">Go Back</button>
    </div>
  );
};

export default Condition;
