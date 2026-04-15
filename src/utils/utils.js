function generateOtp(){
    return Math.floor(10000+Math.random()*900000).toString();
}


function getOtpHtml(otp) {
    return `
    <div style="margin:0; padding:0; background-color:#eef2f7; font-family: 'Segoe UI', Roboto, Arial, sans-serif;">
        
        <div style="
            max-width:480px;
            margin:50px auto;
            background:#ffffff;
            padding:35px 30px;
            border-radius:12px;
            box-shadow:0 8px 25px rgba(0,0,0,0.08);
            text-align:center;
        ">
            
            <h2 style="
                color:#1a1a1a;
                margin-bottom:10px;
                font-weight:600;
            ">
                Your OTP Code
            </h2>

            <p style="
                font-size:15px;
                color:#555;
                margin-bottom:25px;
                line-height:1.5;
            ">
                Use the verification code below to complete your login.  
                This code will expire in <b>5 minutes</b>.
            </p>

            <div style="
                margin:20px 0;
                padding:14px 20px;
                font-size:30px;
                font-weight:700;
                letter-spacing:6px;
                color:#ffffff;
                background:linear-gradient(135deg, #4f46e5, #3b82f6);
                border-radius:10px;
                display:inline-block;
            ">
                ${otp}
            </div>

            <p style="
                font-size:13px;
                color:#888;
                margin-top:20px;
            ">
                Didn’t request this? You can safely ignore this email.
            </p>

            <hr style="
                border:none;
                border-top:1px solid #eee;
                margin:25px 0;
            ">

            <p style="
                font-size:12px;
                color:#aaa;
            ">
                © 2026 Your App. All rights reserved.
            </p>

        </div>

    </div>
    `;
}


export{generateOtp,getOtpHtml}