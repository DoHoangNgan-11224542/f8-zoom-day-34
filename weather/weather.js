function WeatherList() {
  const initialWeatherData = {
    hanoi: {
      city: "Hà Nội",
      temp: 28,
      weather: "Nắng",
      humidity: 65,
    },
    hcm: {
      city: "TP.HCM",
      temp: 32,
      weather: "Nắng",
      humidity: 78,
    },
    danang: {
      city: "Đà Nẵng",
      temp: 30,
      weather: "Mưa",
      humidity: 82,
    },
    haiphong: {
      city: "Hải Phòng",
      temp: 27,
      weather: "Nhiều mây",
      humidity: 75,
    },
    cantho: {
      city: "Cần Thơ",
      temp: 31,
      weather: "Nắng",
      humidity: 72,
    },
    hue: {
      city: "Huế",
      temp: 26,
      weather: "Mưa",
      humidity: 88,
    },
    nhatrang: {
      city: "Nha Trang",
      temp: 29,
      weather: "Nắng",
      humidity: 70,
    },
    dalat: {
      city: "Đà Lạt",
      temp: 20,
      weather: "Nhiều mây",
      humidity: 85,
    },
    quynhon: {
      city: "Quy Nhơn",
      temp: 29,
      weather: "Nhiều mây",
      humidity: 76,
    },
    vungtau: {
      city: "Vũng Tàu",
      temp: 30,
      weather: "Nắng",
      humidity: 74,
    },
    buonmathuot: {
      city: "Buôn Ma Thuột",
      temp: 25,
      weather: "Mưa",
      humidity: 80,
    },
    sapa: {
      city: "Sa Pa",
      temp: 18,
      weather: "Nhiều mây",
      humidity: 90,
    },
    singapore: {
      city: "Singapore",
      temp: 31,
      weather: "Mưa",
      humidity: 84,
    },
    tokyo: {
      city: "Tokyo",
      temp: 22,
      weather: "Nắng",
      humidity: 60,
    },
    bangkok: {
      city: "Bangkok",
      temp: 34,
      weather: "Nắng",
      humidity: 68,
    },
  };

  const [selectedCity, setSelectedCity] = React.useState("hanoi");
  const [weatherData, setWeatherData] = React.useState(initialWeatherData);
  const selectedWeather = weatherData[selectedCity];

  const getWeatherIcon = (weather) => {
    if (weather.includes("Mưa")) {
      return "🌧️";
    }
    if (weather.includes("Nắng")) {
      return "☀️";
    }
    if (weather.includes("Nhiều mây")) {
      return "🌫️";
    }
    return "☁️";
  };

  const getWeatherBackground = (weather) => {
    if (weather.includes("Mưa")) {
      return "url('./images/rainy-img.jpg')";
    }
    if (weather.includes("Nắng")) {
      return "url('./images/sunny-img.jpg')";
    }
    return "url('./images/cloudy-img.jpg')";
  };

  const handleCityChange = (event) => {
    setSelectedCity(event.target.value);
  };

  const getRandomChange = () => {
    return Math.floor(Math.random() * 11) - 5;
  };

  const handleRefresh = () => {
    setWeatherData((prevData) => {
      const currentWeather = prevData[selectedCity];
      const newTemp = currentWeather.temp + getRandomChange();
      const newHumidity = Math.max(
        0,
        Math.min(100, currentWeather.humidity + getRandomChange()),
      );
      return {
        ...prevData,
        [selectedCity]: {
          ...currentWeather,
          temp: newTemp,
          humidity: newHumidity,
        },
      };
    });
  };

  return (
    <div className="weather-container">
      <div className="weather-heading">
        <span className="heading-icon">🌍</span>
        <h2>Thời tiết các thành phố</h2>
        <p>Chọn thành phố để xem thông tin thời tiết</p>
      </div>
      <div className="city-selector">
        <label htmlFor="city">Chọn thành phố</label>
        <select
          id="city"
          name="city"
          value={selectedCity}
          onChange={handleCityChange}
        >
          {Object.entries(weatherData).map(([key, weather]) => (
            <option key={key} value={key}>
              {weather.city}
            </option>
          ))}
        </select>
      </div>
      <div
        className="weather-card"
        style={{
          backgroundImage: getWeatherBackground(selectedWeather.weather),
        }}
        key={selectedCity}
      >
        <p className="weather-city">{selectedWeather.city}</p>
        <div className="weather-icon">
          {getWeatherIcon(selectedWeather.weather)}
        </div>
        <h3 className="weather-temp">{selectedWeather.temp}°C</h3>
        <p className="weather-status">{selectedWeather.weather}</p>
        <div className="weather-details">
          <div className="weather-detail">
            <span>💧</span>
            <div>
              <p>Độ ẩm</p>
              <strong>{selectedWeather.humidity}%</strong>
            </div>
          </div>
          <div className="weather-detail">
            <span>🌡️</span>
            <div>
              <p>Nhiệt độ</p>
              <strong>{selectedWeather.temp}°C</strong>
            </div>
          </div>
        </div>
        <button type="button" className="btn-refresh" onClick={handleRefresh}>
          Làm mới
        </button>
        <p className="weather-note">Dữ liệu thời tiết mô phỏng</p>
      </div>
    </div>
  );
}

const app = (
  <>
    <h1 className="page-title">Weather App</h1>
    <WeatherList />
  </>
);

const root = ReactDOM.createRoot(document.querySelector("#root"));
root.render(app);
