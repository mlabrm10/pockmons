import MonstersPage from './monsters/page';

export default function Home() {
    return (
        <div className="pageM">
            <h3>PocketMonster Index: </h3>
            <div className="main-container">
                <div className="monster-container">
                    <MonstersPage />
                </div>
            </div>
        </div>
    );
}