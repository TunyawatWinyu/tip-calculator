import { useMemo, useState } from "react";

function App() {
  // Dichiarazione dei vari useState
  const [bill, setBill] = useState("");
  const [myTip, setMyTip] = useState(0);
  const [friendTip, setFriendTip] = useState(0);

  // Funzione per il calcolo delle percentuali
  const handlerTips = useMemo(() => {
    let totalTips = bill;
    let myTipsValue = 0;
    let friendTipsValue = 0;

    if (myTip && myTip !== "0%") {
      const myPercentage = parseInt(myTip);
      myTipsValue = (myPercentage * totalTips) / 100;
      totalTips += myTipsValue;
    }
    if (friendTip && friendTip !== "0%") {
      const friendPercentage = parseInt(friendTip);
      friendTipsValue = (friendPercentage * totalTips) / 100;
      totalTips += friendTipsValue;
    }

    return {
      totalTips: totalTips,
      myTipsValue: myTipsValue,
      friendTipsValue: friendTipsValue,
    };
  }, [bill, myTip, friendTip]);

  function handlerReset() {
    setBill("");
    setMyTip(0);
    setFriendTip(0);
  }

  return (
    <div className="App">
      <Bill bill={bill} setBill={setBill} />
      <MyTips myTip={myTip} setMyTip={setMyTip} />
      <FriendTips friendTip={friendTip} setFriendTip={setFriendTip} />
      <Result bill={bill} tip={handlerTips} onReset={handlerReset} />
    </div>
  );
}

function Bill({ bill, setBill }) {
  return (
    <div>
      <span>How much was the bill?</span>
      <input
        type="text"
        placeholder="Bill Value"
        value={bill}
        onChange={(e) => setBill(Number(e.target.value))}
      />
    </div>
  );
}

function MyTips({ myTip, setMyTip }) {
  return (
    <>
      <div>
        <span>How did you like the service?</span>
        <select value={myTip} onChange={(e) => setMyTip(e.target.value)}>
          <option value={"0%"}>Dissatisfied (0%)</option>
          <option value={"5%"}>It was okay (5%)</option>
          <option value={"10%"}>It was good (10%)</option>
          <option value={"20%"}>Absolutely Amazing! (20%)</option>
        </select>
      </div>
    </>
  );
}

function FriendTips({ friendTip, setFriendTip }) {
  return (
    <>
      <div>
        <span>How did your friend like the service?</span>
        <select
          value={friendTip}
          onChange={(e) => setFriendTip(e.target.value)}
        >
          <option value={"0%"}>Dissatisfied (0%)</option>
          <option value={"5%"}>It was okay (5%)</option>
          <option value={"10%"}>It was good (10%)</option>
          <option value={"20%"}>Absolutely Amazing! (20%)</option>
        </select>
      </div>
    </>
  );
}

function Result({ bill, tip, onReset }) {
  const totalTips = tip.myTipsValue + tip.friendTipsValue;
  return (
    <>
      {bill <= 0 ? (
        ""
      ) : (
        <>
          <div>
            <h3>{`You pay $${tip.totalTips} ($${bill} + $${totalTips} tip)`}</h3>
          </div>
          <button onClick={onReset}>Reset</button>
        </>
      )}
    </>
  );
}

export default App;
