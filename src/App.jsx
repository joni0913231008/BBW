import { useState } from "react";
import { dataset } from "./Data.jsx"; // import your dataset
import "./App.css";


export default function CheckboxBoard() {
    const [checked, setChecked] = useState({});
    const [results, setResults] = useState([]);

    const handleChange = (id) => {
        setChecked(prev => ({ ...prev, [id]: !prev[id] }));
    };

    const handleSubmit = () => {
        const selectedTags = Object.keys(checked)
            .filter(key => checked[key])
            .map(key => checkboxToTag[key]);

        const filtered = dataset.filter(item =>
            item.tags.some(tag => selectedTags.includes(tag))
        );

        const uniqueTitles = Array.from(new Set(filtered.map(item => item.title)));
        setResults(uniqueTitles);
    };

    const checkboxToTag = {
        "c1-1": "Shonen",
        "c1-2": "Action",
        "c1-3": "Drama",
        "c1-4": "Fantasy",
        "c1-5": "Romance",
        "c1-6": "Slice of Life",
        "c1-7": "Comedy",
        "c1-8": "Isekai",
        "c1-9": "Psychological",
        "c1-10": "Militär",
        "c2-1": "Dystopia",
        "c2-2": "Good Fantasy",
        "c2-3": "Dark Fantasy",
        "c2-4": "School",
        "c2-5": "deathgame",
        "c2-6": "normal",
        "c2-7": "sci-fi",
        "c2-8": "war",
        "c2-9": "modifyed normal",
        "c2-10": "miscellaneous",
        "c3-1": "-12",
        "c3-2": "12-30",
        "c3-3": "30-50",
        "c3-4": "50-100",
        "c3-5": "100-150",
        "c3-6": "150-300",
        "c3-7": "300-500",
        "c3-8": "500-750",
        "c3-9": "750-1000",
        "c3-10": "1000+",
        "c4-1": "wholesome",
        "c4-2": "happy",
        "c4-3": "hostly happy",
        "c4-4": "neutral",
        "c4-5": "a bit sadder",
        "c4-6": "more sad",
        "c4-7": "sad",
        "c4-8": "rly sad",
        "c4-9": "traumatizing",
        "c4-10": "depressing",
        "c5-1": "mentally challenged",
        "c5-2": "smart",
        "c5-3": "op",
        "c5-4": "nice",
        "c5-5": "hu***sohn",
        "c5-6": "narcissist",
        "c5-7": "dumbass",
        "c5-8": "mad",
        "c5-9": "kid",
        "c5-10": "standard",
        "c6-1": "Mappa",
        "c6-2": "A-1 Pictures",
        "c6-3": "Vit studios",
        "c6-4": "toei",
        "c6-5": "Bones",
        "c6-6": "Doga Kobo",
        "c6-7": "Madhouse",
        "c6-8": "ghibli",
        "c6-9": "trigger",
        "c6-10": "Miscellaneous",
        "c7-1": "much cgi",
        "c7-2": "powerpoint",
        "c7-3": "ass",
        "c7-4": "old",
        "c7-5": "normal",
        "c7-6": "modern",
        "c7-7": "good",
        "c7-8": "great",
        "c7-9": "amazing",
        "c7-10": "unique"

    };

    return (
        <div id="root">
            <div className="board">
                {/* Column 1 */}
                <h3 className="ueberschrift">genre</h3>
                <h3></h3>
                <div className="board-column 1">
                    <input type="checkbox" name="1" className="square" checked={checked["c1-1"] || false}
                           onChange={() => handleChange("c1-1")}/><label className="inputText">Shonen</label>
                    <input type="checkbox" className="square" checked={checked["c1-2"] || false}
                           onChange={() => handleChange("c1-2")}/><label className="inputText">Action</label>
                    <input type="checkbox" className="square" checked={checked["c1-3"] || false}
                           onChange={() => handleChange("c1-3")}/><label className="inputText">Drama</label>
                    <input type="checkbox" className="square" checked={checked["c1-4"] || false}
                           onChange={() => handleChange("c1-4")}/><label className="inputText">Fantasy</label>
                    <input type="checkbox" className="square" checked={checked["c1-5"] || false}
                           onChange={() => handleChange("c1-5")}/><label className="inputText">Romance</label>
                    <input type="checkbox" className="square" checked={checked["c1-6"] || false}
                           onChange={() => handleChange("c1-6")}/><label className="inputText">Slice of Life</label>
                    <input type="checkbox" className="square" checked={checked["c1-7"] || false}
                           onChange={() => handleChange("c1-7")}/><label className="inputText">Comedy</label>
                    <input type="checkbox" className="square" checked={checked["c1-8"] || false}
                           onChange={() => handleChange("c1-8")}/><label className="inputText">Isekai</label>
                    <input type="checkbox" className="square" checked={checked["c1-9"] || false}
                           onChange={() => handleChange("c1-9")}/><label className="inputText">Psychological</label>
                    <input type="checkbox" className="square" checked={checked["c1-10"] || false}
                           onChange={() => handleChange("c1-10")}/><label className="inputText">Militär</label>
                </div>

                {/* Column 2 */}
                <h3 className="ueberschrift">setting</h3>
                <h3></h3>
                <div className="board-column 2">
                    <input type="checkbox" className="square" checked={checked["c2-1"] || false}
                           onChange={() => handleChange("c2-1")}/><label className="inputText">Dystopia</label>
                    <input type="checkbox" className="square" checked={checked["c2-2"] || false}
                           onChange={() => handleChange("c2-2")}/><label className="inputText">Good Fantasy</label>
                    <input type="checkbox" className="square" checked={checked["c2-3"] || false}
                           onChange={() => handleChange("c2-3")}/><label className="inputText">Dark Fantasy</label>
                    <input type="checkbox" className="square" checked={checked["c2-4"] || false}
                           onChange={() => handleChange("c2-4")}/><label className="inputText">School</label>
                    <input type="checkbox" className="square" checked={checked["c2-5"] || false}
                           onChange={() => handleChange("c2-5")}/><label className="inputText">deathgame</label>
                    <input type="checkbox" className="square" checked={checked["c2-6"] || false}
                           onChange={() => handleChange("c2-6")}/><label className="inputText">normal</label>
                    <input type="checkbox" className="square" checked={checked["c2-7"] || false}
                           onChange={() => handleChange("c2-7")}/><label className="inputText">sci-fi</label>
                    <input type="checkbox" className="square" checked={checked["c2-8"] || false}
                           onChange={() => handleChange("c2-8")}/><label className="inputText">war</label>
                    <input type="checkbox" className="square" checked={checked["c2-9"] || false}
                           onChange={() => handleChange("c2-9")}/><label className="inputText">modifyed normal</label>
                    <input type="checkbox" className="square" checked={checked["c2-10"] || false}
                           onChange={() => handleChange("c2-10")}/><label className="inputText" >rest</label>
                </div>

                {/* Column 3 */}
                <h3 className="ueberschrift">length</h3>
                <h3></h3>
                <div className="board-column1">
                    <input type="checkbox" className="square" checked={checked["c3-1"] || false}
                           onChange={() => handleChange("c3-1")}/><label className="inputText">-12</label>
                    <input type="checkbox" className="square" checked={checked["c3-2"] || false}
                           onChange={() => handleChange("c3-2")}/><label className="inputText">12-30</label>
                    <input type="checkbox" className="square" checked={checked["c3-3"] || false}
                           onChange={() => handleChange("c3-3")}/><label className="inputText">30-50</label>
                    <input type="checkbox" className="square" checked={checked["c3-4"] || false}
                           onChange={() => handleChange("c3-4")}/><label className="inputText">50-100</label>
                    <input type="checkbox" className="square" checked={checked["c3-5"] || false}
                           onChange={() => handleChange("c3-5")}/><label className="inputText">100-150</label>
                    <input type="checkbox" className="square" checked={checked["c3-6"] || false}
                           onChange={() => handleChange("c3-6")}/><label className="inputText">150-300</label>
                    <input type="checkbox" className="square" checked={checked["c3-7"] || false}
                           onChange={() => handleChange("c3-7")}/><label className="inputText">300-500</label>
                    <input type="checkbox" className="square" checked={checked["c3-8"] || false}
                           onChange={() => handleChange("c3-8")}/><label className="inputText">500-750</label>
                    <input type="checkbox" className="square" checked={checked["c3-9"] || false}
                           onChange={() => handleChange("c3-9")}/><label className="inputText">750-1000</label>
                    <input type="checkbox" className="square" checked={checked["c3-10"] || false}
                           onChange={() => handleChange("c3-10")}/><label className="inputText">1000+</label>
                </div>

                <h3 className="ueberschrift">happiness</h3>
                <h3></h3>
                <div className="board-column 2">
                    <input type="checkbox" className="square" checked={checked["c4-1"] || false}
                           onChange={() => handleChange("c4-1")}/><label className="inputText">wholesome</label>
                    <input type="checkbox" className="square" checked={checked["c4-2"] || false}
                           onChange={() => handleChange("c4-2")}/><label className="inputText">happy</label>
                    <input type="checkbox" className="square" checked={checked["c4-3"] || false}
                           onChange={() => handleChange("c4-3")}/><label className="inputText">mostly happy</label>
                    <input type="checkbox" className="square" checked={checked["c4-4"] || false}
                           onChange={() => handleChange("c4-4")}/><label className="inputText">neutral</label>
                    <input type="checkbox" className="square" checked={checked["c4-5"] || false}
                           onChange={() => handleChange("c4-5")}/><label className="inputText">a bit sader</label>
                    <input type="checkbox" className="square" checked={checked["c4-6"] || false}
                           onChange={() => handleChange("c4-6")}/><label className="inputText">more sad</label>
                    <input type="checkbox" className="square" checked={checked["c4-7"] || false}
                           onChange={() => handleChange("c4-7")}/><label className="inputText">sad</label>
                    <input type="checkbox" className="square" checked={checked["c4-8"] || false}
                           onChange={() => handleChange("c4-8")}/><label className="inputText">rly sad</label>
                    <input type="checkbox" className="square" checked={checked["c4-9"] || false}
                           onChange={() => handleChange("c4-9")}/><label className="inputText">traumatizing</label>
                    <input type="checkbox" className="square" checked={checked["c4-10"] || false}
                           onChange={() => handleChange("c4-10")}/><label className="inputText">Depressing</label>
                </div>

                <h3 className="ueberschrift">maincharacter</h3>
                <h3></h3>
                <div className="board-column 1">
                    <input type="checkbox" className="square" checked={checked["c5-1"] || false}
                           onChange={() => handleChange("c5-1")}/><label className="inputText">mentaly challanged</label>
                    <input type="checkbox" className="square" checked={checked["c5-2"] || false}
                           onChange={() => handleChange("c5-2")}/><label className="inputText">Smart</label>
                    <input type="checkbox" className="square" checked={checked["c5-3"] || false}
                           onChange={() => handleChange("c5-3")}/><label className="inputText">op</label>
                    <input type="checkbox" className="square" checked={checked["c5-4"] || false}
                           onChange={() => handleChange("c5-4")}/><label className="inputText">nice</label>
                    <input type="checkbox" className="square" checked={checked["c5-5"] || false}
                           onChange={() => handleChange("c5-5")}/><label className="inputText">hu***sohn</label>
                    <input type="checkbox" className="square" checked={checked["c5-6"] || false}
                           onChange={() => handleChange("c5-6")}/><label className="inputText">narcissist</label>
                    <input type="checkbox" className="square" checked={checked["c5-7"] || false}
                           onChange={() => handleChange("c5-7")}/><label className="inputText">dumbass</label>
                    <input type="checkbox" className="square" checked={checked["c5-8"] || false}
                           onChange={() => handleChange("c5-8")}/><label className="inputText">mad</label>
                    <input type="checkbox" className="square" checked={checked["c5-9"] || false}
                           onChange={() => handleChange("c5-9")}/><label className="inputText">kid</label>
                    <input type="checkbox" className="square" checked={checked["c5-10"] || false}
                           onChange={() => handleChange("c5-10")}/><label className="inputText">standard</label>
                </div>

                <h3 className="ueberschrift">Entwicklerstudio</h3>
                <h3></h3>
                <div className="board-column 2">
                    <input type="checkbox" className="square" checked={checked["c6-1"] || false}
                           onChange={() => handleChange("c6-1")}/><label className="inputText">Mappa</label>
                    <input type="checkbox" className="square" checked={checked["c6-2"] || false}
                           onChange={() => handleChange("c6-2")}/><label className="inputText">A-1 Pictures</label>
                    <input type="checkbox" className="square" checked={checked["c6-3"] || false}
                           onChange={() => handleChange("c6-3")}/><label className="inputText">Vit studios</label>
                    <input type="checkbox" className="square" checked={checked["c6-4"] || false}
                           onChange={() => handleChange("c6-4")}/><label className="inputText">toei</label>
                    <input type="checkbox" className="square" checked={checked["c6-5"] || false}
                           onChange={() => handleChange("c6-5")}/><label className="inputText">Madhouse</label>
                    <input type="checkbox" className="square" checked={checked["c6-6"] || false}
                           onChange={() => handleChange("c6-6")}/><label className="inputText">Doga Kobo</label>
                    <input type="checkbox" className="square" checked={checked["c6-7"] || false}
                           onChange={() => handleChange("c6-7")}/><label className="inputText">ghibli</label>
                    <input type="checkbox" className="square" checked={checked["c6-8"] || false}
                           onChange={() => handleChange("c6-8")}/><label className="inputText">trigger</label>
                    <input type="checkbox" className="square" checked={checked["c6-9"] || false}
                           onChange={() => handleChange("c6-9")}/><label className="inputText">Bones</label>
                    <input type="checkbox" className="square" checked={checked["c6-10"] || false}
                           onChange={() => handleChange("c6-10")}/><label className="inputText">miscellaneous</label>
                </div>

                <h3 className="ueberschrift">Animation</h3>
                <h3></h3>
                <div className="board-column 1">
                    <input type="checkbox" className="square" checked={checked["c7-1"] || false}
                           onChange={() => handleChange("c7-1")}/><label className="inputText">much cgi</label>
                    <input type="checkbox" className="square" checked={checked["c7-2"] || false}
                           onChange={() => handleChange("c7-2")}/><label className="inputText">powerpoint</label>
                    <input type="checkbox" className="square" checked={checked["c7-3"] || false}
                           onChange={() => handleChange("c7-3")}/><label className="inputText">ass</label>
                    <input type="checkbox" className="square" checked={checked["c7-4"] || false}
                           onChange={() => handleChange("c7-4")}/><label className="inputText">old</label>
                    <input type="checkbox" className="square" checked={checked["c7-5"] || false}
                           onChange={() => handleChange("c7-5")}/><label className="inputText">normal</label>
                    <input type="checkbox" className="square" checked={checked["c7-6"] || false}
                           onChange={() => handleChange("c7-6")}/><label className="inputText">modern</label>
                    <input type="checkbox" className="square" checked={checked["c7-7"] || false}
                           onChange={() => handleChange("c7-7")}/><label className="inputText">good</label>
                    <input type="checkbox" className="square" checked={checked["c7-8"] || false}
                           onChange={() => handleChange("c7-8")}/><label className="inputText">great</label>
                    <input type="checkbox" className="square" checked={checked["c7-9"] || false}
                           onChange={() => handleChange("c7-9")}/><label className="inputText">amazing</label>
                    <input type="checkbox" className="square" checked={checked["c7-10"] || false}
                           onChange={() => handleChange("c7-10")}/><label className="inputText">unique</label>
                </div>
                <h3></h3>
                {/* Button */}
                <div>
                    <input type="button" className="button" onClick={handleSubmit}/><label className="inputText">search shows</label>
                </div>


            </div>

            {/* Results */}
            {results.length > 0 && (
                <div style={{ marginTop: "2rem" }}>
                    <h3 className="resultHeader">Gefundene Titel:</h3>
                    <ul className="resultList">
                        {results.map((title) => (
                            <li key={title} className="resultText">{title}</li>
                        ))}
                    </ul>
                </div>
            )}


        </div>
    );
}

