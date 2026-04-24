import { useState, useEffect } from "react";

function YoutubeApi(){
    const [data, setData] = useState([]);

    const key = "AIzaSyAMRnxDi6OZek9jEbuiJHws2a8VcDtmD0w";

    const url =
      "https://www.googleapis.com/youtube/v3/search?part=snippet&q=reactjs&type=video&maxResults=5&key=";

    const getData = async () => {
      const response = await fetch(`${url}${key}`);
      const jsonData = await response.json();

      console.log(jsonData.items);
      setData(jsonData.items);
    };

    useEffect(() => {
      getData();
    }, []);

    return <div>{data}</div>;
}

export default YoutubeApi;