import React from "react";
import "./style.scss";

/**
 * CardImage component
 *
 * Handles responsive images.
 *
 * @param <Array<{ name: String, url: String }>>
 *
 * @returns <React.Element>
 */
export const VehicleImage = ({ media }) => {
    if (!media || media.length === 0) return null;

    // Assumes the order of images. Not ideal for a production scenario;
    // preferably they'd be labelled appropriately.
    const { url: medium } = media[0];
    const { url: small } = media[1] || {};

    return (
        <picture className="VehicleImage">
            <source media="(min-width: 900px)" srcSet={medium} />
            {/*
              alt text left intentionally blank as the nearby text is suitably descriptive.
              @see: https://www.w3.org/WAI/tutorials/images/decision-tree/
              > Does the image contribute meaning to the current page or context?
              > … and it shows content that is redundant to real text nearby.

              (note: ideally it would be the first point, "and it’s a simple graphic or photograph.",
              but all provided alt text is `vehicle` which is repetitive and not descriptive enough.)
            */}
            <img src={small || medium} width="300" height="300" alt="" />
        </picture>
    );
};
