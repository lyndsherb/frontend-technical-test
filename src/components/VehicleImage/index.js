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
export const CardImage = ({ media }) => {
    if (!media || media.length === 0) return null;

    // Assumes the order of images. Not ideal for a production scenario;
    // preferably they'd be labelled appropriately.
    const [{ url: medium }, { url: small }] = media;

    return (
        <picture className="vehicle__image">
            <source media="(width >= 900px)" srcSet={medium} />
            <img src={small} width="300" height="300" />
        </picture>
    );
};
