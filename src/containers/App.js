import React, { PropTypes } from 'react';

import Footer from './Footer';
import Navigation from './Navigation';
import UnderHoodModal from './UnderHoodModal';

class App extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      showModal: false
    };
  }

  eventHandler(type) {
    let { showModal } = this.state;

    switch(type) {
      case 'OPEN' :
        showModal = true;
        break;
      case 'CLOSE' :
        showModal = false;
        break;
    }

    this.setState({
      showModal: showModal
    });
  }

  render() {
    const { showModal } = this.state;

    return (
      <div>
        <Navigation />
        {this.props.children}
        <Footer 
            open={this.eventHandler.bind(this, 'OPEN')}/>
        <UnderHoodModal
            close={this.eventHandler.bind(this, 'CLOSE')}
            show={showModal} />
      </div>
    );
  }
}

App.propTypes = {
  children: PropTypes.element
};

export default App;