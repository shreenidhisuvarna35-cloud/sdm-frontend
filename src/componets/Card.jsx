
import React from 'react'
import axios from 'axios'

export default function Card({ image, name, price, pid }) {

    const stl1 = {
        backgroundColor: '#ffffff',
        color: '#1f2937',
        width: '230px',
        borderRadius: '15px',
        overflow: 'hidden',
        boxShadow: '0 5px 20px rgba(0,0,0,0.12)',
        transition: '0.3s',
        textAlign: 'center',
        fontFamily: 'Arial, sans-serif',
        paddingBottom: '15px'
    }

    const handleDelete = async (idd) => {
        try {
            const del = await axios.delete(`http://localhost:5000/api/del/${idd}`)
            console.log(del)
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div style={stl1}>

            <img
                src={image}
                alt={name}
                style={{
                    height: '160px',
                    width: '100%',
                    objectFit: 'cover',
                    backgroundColor: '#f3f4f6'
                }}
            />

            <div style={{ padding: '12px' }}>

                <h2 style={{
                    fontSize: '19px',
                    margin: '8px 0',
                    color: '#312e81',
                    fontWeight: 'bold'
                }}>
                    {name}
                </h2>

                <h3 style={{
                    fontSize: '17px',
                    color: '#059669',
                    margin: '10px 0 15px'
                }}>
                    ₹ {price}
                </h3>

                <button
                    onClick={() => handleDelete(pid)}
                    style={{
                        background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                        color: 'white',
                        border: 'none',
                        padding: '10px 25px',
                        borderRadius: '8px',
                        fontSize: '14px',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        width: '100%'
                    }}
                >
                    🗑 Delete
                </button>

            </div>
        </div>
    )
}
