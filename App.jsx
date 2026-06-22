import React, { useEffect, useState } from "react";
import { Card } from 'antd';

const { Meta } = Card;

export default function App() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch('https://dummyjson.com/products')
      .then(res => res.json())
      .then((resData) => { // แก้ไขการรับค่าจาก API ให้ถูกต้อง
        setData(resData.products);
      })
      .catch(err => console.error(err)); // เพิ่มการดักจับ Error
  }, []);

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', padding: '20px' }}>
      {data.map((i) => {
        return (
          // เพิ่ม key เพื่อป้องกัน Warning ใน React
          <div key={i.id}> 
            <Card
              hoverable
              variant="borderless"
              style={{ width: 240 }}
              cover={<img draggable={false} alt={i.title} src={i.images[0]} />}
            >
              <Meta title={i.title} description={i.description} />
            </Card>
          </div>
        );
      })}
    </div>
  );
}