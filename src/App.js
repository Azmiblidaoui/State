import React from 'react';
import './App.css';

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      person: {
        fullName: "Azmi Blidaoui",
        bio: "A passionate developer with expertise in web technologies and software engineering.",
        imgSrc: "https://via.placeholder.com/150", // Replace with actual image URL
        profession: "Software Developer"
      },
      shows: false,
      mountTime: new Date(),
      timeSinceMount: 0
    };
  }

  toggleShow = () => {
    this.setState(prevState => ({
      shows: !prevState.shows
    }));
  };

  componentDidMount() {
    this.interval = setInterval(() => {
      const currentTime = new Date();
      const timeDiff = Math.floor((currentTime - this.state.mountTime) / 1000); // in seconds
      this.setState({
        timeSinceMount: timeDiff
      });
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  render() {
    const { person, shows, timeSinceMount } = this.state;

    return (
      <div className="App">
        <header className="App-header">
          <h1>Profile App</h1>
          
          <button onClick={this.toggleShow} className="toggle-btn">
            {shows ? 'Hide Profile' : 'Show Profile'}
          </button>

          <div className="time-display">
            Time since component mounted: {timeSinceMount} seconds
          </div>

          {shows && (
            <div className="profile-card">
              <img src={person.imgSrc} alt={person.fullName} className="profile-img" />
              <h2>{person.fullName}</h2>
              <p className="profession">{person.profession}</p>
              <p className="bio">{person.bio}</p>
            </div>
          )}
        </header>
      </div>
    );
  }
}

export default App;