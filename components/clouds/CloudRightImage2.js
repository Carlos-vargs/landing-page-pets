import React from 'react';
import useNearViewport from "../useNearViewport";

function CloudLeftImage2({ url, x, y, sizeW, sizeH, id, fill }) {
    const [bgRef, isNear] = useNearViewport();
    return (
        <svg
            ref={bgRef}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 905 765"
        >

            {
                fill
                    ? ''
                    : <defs>
                        <pattern id={id} patternUnits="userSpaceOnUse" width="100%" height="100%">
                            <image href={isNear ? url : undefined} x={x} y={y} width={sizeW} height={sizeH} />
                        </pattern>
                    </defs>
            }

            <path d="M759 4.9c0 .4-6.2 1.1-13.7 1.4-26.8 1.2-54 8-76.4 19.2-15.7 7.9-23.6 14.1-42.9 33.8-58.8 60.1-98.2 84.6-141.5 88.2-7.7.7-13.3.2-48-4-28.7-3.5-56-6.5-68.4-7.4-17-1.4-52.8-1.4-64.6-.1-52.7 5.9-87.5 29.6-110 74.8-2.9 5.9-8.8 18.8-13 28.7-20.7 48.3-33.2 69.7-52.2 89.6-13.1 13.7-28.1 24.8-49.9 37-16.6 9.2-24.1 14.8-34.5 25.6-17.3 18-28.3 39.7-33.6 66-2.6 13.2-2.3 39.5.5 53 10.2 47.7 41 83.9 84.9 99.6 20.5 7.4 30.6 8.6 79.3 9.2 100 1.3 131.3 3.1 184 10.5 75.7 10.8 122.6 25.9 241.3 77.9 43.8 19.2 66.2 28.2 85.4 34.5 25.9 8.4 52.4 14 73.1 15.3 5.6.3 10.2 1 10.2 1.5 0 .4 6.3.8 14 .8s14-.4 14-.8c0-.5 4.8-1.2 10.8-1.5 24.2-1.5 45.9-10 66.7-26.2 8.1-6.4 22.9-21 27.8-27.6l2.7-3.6V66.7L893.3 55c-16.9-16.7-34.1-27.6-57.3-36.3C816.6 11.5 788.3 6 770.3 6c-5.5 0-9.3-.4-9.3-1s-.4-1-1-1c-.5 0-1 .4-1 .9z"
                fill={fill ? fill : `url(#${id})`}

            />
        </svg>

    );
}

export default CloudLeftImage2;