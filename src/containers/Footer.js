import React, {PropTypes} from 'react';
import { Navbar } from 'react-bootstrap';

class Footer extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    const { open } = this.props;

    return (
      <Navbar inverse fixedBottom={true}>
        <Navbar.Text>
          A React demo brought to you by <Navbar.Link href="http://coyotewolf.com/" target="_blank">Ryan Boros</Navbar.Link>
        </Navbar.Text>
        <Navbar.Text pullRight>
          <Navbar.Link style={{cursor: 'pointer'}} onClick={open}>
            Under the Hood
          </Navbar.Link>
        </Navbar.Text>
      </Navbar> 
    );
  }
}

Footer.propTypes = {
  open: PropTypes.func
};

export default Footer;