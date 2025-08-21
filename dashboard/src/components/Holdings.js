import React, { useState, useEffect } from "react";
import {holdings} from '../data/data';
import VerticalGraph from './VerticalGraph';
import axios from 'axios';


const Holdings = () => {
  const [allholdings , setAllHoldings] = useState([]);

  useEffect(()=>{
    axios.get("http://localhost:3002/allholdings").then((res)=>{
      setAllHoldings(res.data);
    });
  },[]);

  const labels = allholdings.map((subArray)=> subArray['name']);



 const data1 = {
  labels,
  datasets: [
    {
      label: 'Dataset 1',
      data: allholdings.map((stock) => Number(stock.price)),
      backgroundColor: 'rgba(255, 99, 132, 0.5)',
    },
  ],
};

  return (
    <>
      <h3 className="title">Holdings ({allholdings.length})</h3>

      <div className="order-table">
        {
          <table>
            <thead>
              <tr>
                <th>Instrument</th>
                <th>Qty.</th>
                <th>Avg. cost</th>
                <th>LTP</th>
                <th>Cur. val</th>
                <th>P&L</th>
                <th>Net chg.</th>
                <th>Day chg.</th>
              </tr>
            </thead>

            <tbody>
              {allholdings.map((stock, index) => {
                const currVal = stock.price*stock.qty;
                const isProfit = currVal - stock.avg*stock.qty >= 0.0;
                const profClass = isProfit ? 'profit' : 'loss';
                const dayClass = stock.isLoss ? 'loss' : 'profit';
                console.log(stock);
                console.log(stock.isLoss);
              return (
                <tr key={index}>
                  <td>{stock.name}</td>
                  <td>{stock.qty}</td>
                  <td>{stock.avg}</td>
                  <td>{stock.price}</td>
                  <td>{currVal}</td>
                  <td className={profClass}>{(currVal-stock.avg*stock.qty).toFixed(2)}</td>
                  <td className={profClass}>{stock.net}</td>
                  <td className={dayClass}>{stock.day}</td>
                </tr>
                 );
              })}
            </tbody>
          </table>
        }
      </div>

      <div className="row">
        <div className="col">
          <h5>
            29,875.<span>55</span>{" "}
          </h5>
          <p>Total investment</p>
        </div>
        <div className="col">
          <h5>
            31,428.<span>95</span>{" "}
          </h5>
          <p>Current value</p>
        </div>
        <div className="col">
          <h5>1,553.40 (+5.20%)</h5>
          <p>P&L</p>
        </div>
      </div>
      < VerticalGraph data={data1}/>
    </>
  );
};

export default Holdings;