/* 
    Name: Woodna Adrien
    Course: CSC 350 - Innovative Web Development
    Professor: Simon Cehn
    Assignment: Week 3 - React Component
    Description: Reusable Image component displaying cartoon characters in App
    Date: April 1st, 2026
*/

import React from "react";

function Image({src, width}){
    return (
        <img
            src={src}
            width={width}
            alt="cartoon"
            className="img-fluid"
            style={{
                margin: "auto", 
                borderRadius: "50%", //make it circular
                objectFit: "cover",
                width: "200px",
                height: width,
                border: "3px solid white",
                display: "block"
            }}
        />
    );
}

export default Image;