import "./styles.css"
import carImg from "../../assets/car.png";

export default function Cards() {
    return (
        <div className="dsct-card">
            <img src={carImg} alt="Carro" />
            <p>Lorem ipsum dolor</p>
        </div>
    );
}