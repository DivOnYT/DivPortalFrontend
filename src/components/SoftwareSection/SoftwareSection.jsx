import React, { useRef, useState, useEffect } from 'react';
import "./SoftwareSection.css";
import SoftwareCard from "../SoftwareCard/SoftwareCard.jsx";
import { BsChevronRight, BsChevronLeft  } from "react-icons/bs";

const SoftwareSection = ({ data, onCardClick  }) => {
    const { name, softwares, homePage } = data;
    const containerRef = useRef();
    const [scrollPosition, setScrollPosition] = useState(0);
    const [showScrollRightButton, setShowScrollRightButton] = useState(false);
    const [showScrollLeftButton, setShowScrollLeftButton] = useState(false);
    const softwareCardWidth = 370;
    

    useEffect(() => {
        if (containerRef.current) {
            if (scrollPosition != (containerRef.current.scrollWidth-containerRef.current.clientWidth)){
                setShowScrollRightButton(scroll => true);

            }
            if (scrollPosition == (containerRef.current.scrollWidth- containerRef.current.clientWidth)) {
                setShowScrollRightButton(scroll => false);
            }
            if (scrollPosition !== 0) {
                setShowScrollLeftButton(scroll => true);
            } else if (scrollPosition === 0) {
                setShowScrollLeftButton(scroll => false);
                console.log(scrollPosition)
            }
        }
    }, [scrollPosition, containerRef.current, softwareCardWidth]);

    useEffect(() => {
        if (containerRef.current) {
            const remainingScroll = containerRef.current.scrollWidth - containerRef.current.clientWidth - scrollPosition;
            if (remainingScroll <= 4 * softwareCardWidth) {
                console.log("Il reste 4 SoftwareCards à scroller");
            }
        }
    }, [scrollPosition]);

    const scrollRight = () => {
        const new_scroll = scrollPosition + softwareCardWidth
        containerRef.current.scrollTo({
            left: new_scroll,
            behavior: 'smooth'
        });

        if (scrollPosition + softwareCardWidth < containerRef.current.scrollWidth- containerRef.current.clientWidth) {
            setScrollPosition(prevScroll => new_scroll);
        } else {
            setScrollPosition(prevScroll => containerRef.current.scrollWidth- containerRef.current.clientWidth);
        }
    };

    const scrollLeft = () => {
        const new_scroll = scrollPosition - softwareCardWidth
        containerRef.current.scrollTo({
            left: new_scroll,
            behavior: 'smooth'
        });
        if (scrollPosition - softwareCardWidth > 0) {
            setScrollPosition(prevScroll => new_scroll);
        } else {
            setScrollPosition(prevScroll => 0);
        }
    };

    return (
        <div className={"SoftwareSection"}>
            <h2 className={"SoftwareSectionTitle"}>{name}</h2>
            <div className={"container"} ref={containerRef}>

                <div className={"SoftwareCards"}>

                    {softwares && softwares.map((software, index) => (
                        <SoftwareCard
                            key={software.id}
                            software={software}
                            onClick={() => onCardClick(software)}
                        />
                    ))}
                    {showScrollLeftButton &&
                        <div onClick={scrollLeft} className={"ScrollLeftFrame"}>
                            <BsChevronLeft size={40} color={"var(--white)"}/>
                        </div>

                    }

                    {showScrollRightButton &&
                        <div onClick={scrollRight} className={"ScrollRightFrame"}>
                            <BsChevronRight size={40} color={"var(--white)"}/>
                        </div>
                    }
                </div>

            </div>

        </div>
    );
};

export default SoftwareSection;
