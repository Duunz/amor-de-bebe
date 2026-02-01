import React from 'react';
import '../styles/InfoSection.css';

// Import icons
import iconAltaCalidad from '../images/home/Home-icons/alta-calidad.png';
import iconTienda from '../images/home/Home-icons/tienda.png';
import iconHeart from '../images/home/Home-icons/heart.png';
import iconTiempo from '../images/home/Home-icons/tiempo.png';

const infoData = [
    {
        icon: iconAltaCalidad,
        title: 'Productos de la mejor calidad',
        description: 'Seleccionamos cuidadosamente cada producto para garantizar la máxima calidad para tu bebé'
    },
    {
        icon: iconTienda,
        title: 'Recoge en tienda',
        description: 'Opción de recoger tu pedido en nuestra tienda física para mayor comodidad'
    },
    {
        icon: iconHeart,
        title: 'Amados por madres locales',
        description: 'Miles de madres confían en nosotros para cuidar de sus pequeños'
    },
    {
        icon: iconTiempo,
        title: 'Compra cuando quieras',
        description: 'Nuestra tienda online está disponible 24/7 para tu comodidad'
    }
];

function InfoSection() {
    return (
        <section className="info-section">
            {infoData.map((item, index) => (
                <div key={index} className="info-item">
                    <img src={item.icon} alt="" className="info-icon" />
                    <h4 className="info-title">{item.title}</h4>
                    <p className="info-description">{item.description}</p>
                </div>
            ))}
        </section>
    );
}

export default InfoSection;