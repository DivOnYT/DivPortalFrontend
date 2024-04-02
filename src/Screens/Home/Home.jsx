import React, {useState, useEffect} from 'react';
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../components/AuthContext/AuthContext.js"
import { DotLoader, PulseLoader } from 'react-spinners';
import { Scrollbar } from 'react-scrollbars-custom';
import SoftwareSection from "../../components/SoftwareSection/SoftwareSection.jsx";

import SoftwarePage from "../../components/SoftwarePage/SoftwarePage.jsx";

import {motion} from "framer-motion";
import "./Home.css"
import {Image} from "react-bootstrap";

const { ipcRenderer } = window.require('electron')

import Logout from "../../../assets/logout.png"
import TopArrow from "../../../assets/top-arrow.png"
import DownArrow from "../../../assets/bottom-arrow.png"

const Home = () => {

    const navigate = useNavigate();
    const { TokenCRSF, token } = useAuth();
    const [isShowed, setIsShowed] = useState(true);
    const [isLoading, setIsLoading] = useState(true);
    const [username, setUsername] = useState("Côme")

    const [homePageContent, setHomePageContent] = useState("test")

    const { setEmail, setPassword, password, email } = useAuth()


    const data = [
        {
            id: 0,
            name: "Tendance",
            softwares: [
                {
                    id: 0,
                    Game: "TheLastTeddy",
                    Price: 25,
                    category: "Game",
                    dataImg: "Dataimg"
                },
                {
                    id: 1,
                    Game: "CS:GO",
                    Price: 10,
                    category: "Game",
                    dataImg: "Dataimg"
                },
                {
                    id: 2,
                    Game: "TheLastTeddy",
                    Price: 25,
                    category: "Game",
                    dataImg: "Dataimg"
                },
                {
                    id: 3,
                    Game: "CS:GO",
                    Price: 10,
                    category: "Game",
                    dataImg: "Dataimg"
                },
                {
                    id: 4,
                    Game: "TheLastTeddy",
                    Price: 25,
                    category: "Game",
                    dataImg: "Dataimg"
                },
                {
                    id: 5,
                    Game: "CS:GO",
                    Price: 10,
                    category: "Game",
                    dataImg: "Dataimg"
                },
                {
                    id: 6,
                    Game: "CS:GO",
                    Price: 10,
                    category: "Game",
                    dataImg: "Dataimg"
                },
                {
                    id: 7,
                    Game: "TheLastTeddy",
                    Price: 25,
                    category: "Game",
                    dataImg: "Dataimg"
                },
                {
                    id: 8,
                    Game: "CS:GO",
                    Price: 10,
                    category: "Game",
                    dataImg: "Dataimg"
                }
            ]
        },
        {
            id: 1,
            name: "Jeux intéréssants",
            softwares: [
                {
                    id: 0,
                    Game: "TheLastTeddy",
                    Price: 25,
                    category: "Game",
                    dataImg: "Dataimg"
                },
                {
                    id: 1,
                    Game: "CS:GO",
                    Price: 10,
                    category: "Game",
                    dataImg: "Dataimg"
                },
                {
                    id: 2,
                    Game: "TheLastTeddy",
                    Price: 25,
                    category: "Game",
                    dataImg: "Dataimg"
                },
                {
                    id: 3,
                    Game: "CS:GO",
                    Price: 10,
                    category: "Game",
                    dataImg: "Dataimg"
                },
                {
                    id: 4,
                    Game: "TheLastTeddy",
                    Price: 25,
                    category: "Game",
                    dataImg: "Dataimg"
                },
                {
                    id: 5,
                    Game: "TheLastTeddy",
                    Price: 25,
                    category: "Game",
                    dataImg: "Dataimg"
                },
            ]
        }
    ];
    console.log(homePageContent)

    const handleHomePageContentUpdate = (content) => {
        setHomePageContent(h => content);
        console.log(homePageContent)
    };

    useEffect(() => {
        if (isLoading) {
            setIsLoading(i => false)
        }
    })

    const handleShowHideDiv = () => {
        setIsShowed(i => !i)
    }

    const handleSignOut = () => {
        ipcRenderer.send("reset-credentials")
        setEmail(e => "")
        setPassword(p => "")
        console.log("Email supprimé")
    }

    return (
        <div className={"HomeDiv"}>
            {isLoading &&
                <div className={"LoadingFrame"}>
                    <div style={{margin: "auto"}}>
                        <DotLoader loading={isLoading} color={"#FFF"} size={100}/>
                    </div>
                    <div className={"LoadingText"}>
                        <h1>Loading</h1>
                        <PulseLoader style={{verticalAlign: 'middle', marginBottom: '-25px'}} color={'#FFF'}
                                     size={10}/>
                    </div>
                </div>
            }
            {!isLoading &&
                <div className={"HomePage"}>
                    <div className={"LeftCategory"}>

                        <motion.div className={"ActionsDiv"} animate={{
                            scale: 1,
                            borderTopLeftRadius: 0,
                            borderTopRightRadius: 0,
                            borderBottomRightRadius: 40,
                            borderBottomLeftRadius: 40,
                            zIndex: 1,
                            y: isShowed ? 0 : "-95%",
                        }} initial={{scale: 0}}>
                            <div className={"JustifyContentElements"}>
                                <h1 className={"UsernameElement"}>{username} - Logged</h1>
                                <div className={"LeftCategoryElements"}>

                                    <div className={"CategoryDivElements"}>
                                        <div>
                                            <h1 className={"RecommendationElement"}>Recommendations</h1>
                                        </div>

                                        <h1 className={"CategoryElement"}>Jeux</h1>
                                        <div className="horizontal-spacer"></div>
                                        <h1 className={"CategoryElement"}>Programmes</h1>
                                        <div className="horizontal-spacer"></div>
                                    </div>
                                </div>

                                <div className={"SignOutDiv"} onClick={handleSignOut}>
                                    <Image src={Logout} alt={"Logout Button"} width={20} height={22}/>
                                    <h1 className={"BanalisedText"}>Sign out</h1>
                                </div>
                                <div className={"HideShowDiv"} onClick={handleShowHideDiv}>
                                    <Image style={{float: "left"}} src={isShowed ? TopArrow : DownArrow}
                                           alt={"Show and Hide The BarDiv"} width={20} height={22}/>
                                    <h1 className={"BanalisedText"}>{isShowed ? "Hide" : "Show"}</h1>
                                </div>


                            </div>
                        </motion.div>


                    </div>
                    <motion.div className={"RightCategory"}
                                initial={{marginLeft: "clamp(50px, 1%, 350px)"}}
                        /*animate={{marginLeft: isShowed ? "clamp(50px, 2%, 350px)" : "clamp(0px, 0%, 350px)"}}

                        exit={{marginLeft: "clamp(100px, 15%, 350px)"}}>*/>
                        <Scrollbar
                            style={{
                                position: "relative",
                                width: "100%",
                                height: "clamp(96%, 96%, 98%)",
                                display: "flex",
                                gap: 60,
                            }}
                            trackYProps={{style: {backgroundColor: "var(--third-color)"}}}
                            thumbYProps={{style: {backgroundColor: "var(--main-color)", opacity: "0.5"}}}
                            noScrollX={true}
                        >

                            {homePageContent === null ? (
                                <div className={"SoftwareSectionDiv"}>
                                    {data.map(category => (
                                        <SoftwareSection
                                            key={category.id}
                                            data={category}
                                            onCardClick={handleHomePageContentUpdate}
                                        />
                                    ))}
                                </div>
                            ) : (
                                <div className={"SoftwareOpenedDiv"}>
                                    <SoftwarePage
                                        data={homePageContent}
                                        onCardClick={handleHomePageContentUpdate}
                                    />
                                </div>
                            )}


                        </Scrollbar>

                    </motion.div>

                </div>
            }
        </div>
    );

}

export default Home;