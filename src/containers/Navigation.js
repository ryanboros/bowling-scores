import React from 'react';
import { Nav, Navbar, NavItem } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';

class Navigation extends React.Component {
  render() {
    return (
      <Navbar inverse>
        <Navbar.Header>
          <Navbar.Brand>
            MG Bowling Club
          </Navbar.Brand>
        </Navbar.Header>
        <Nav pullRight>
          <LinkContainer to={{pathname: '/high-scores'}}>
            <NavItem>High Score</NavItem>
          </LinkContainer>
          <LinkContainer to={{pathname: '/member-stats'}}>
            <NavItem>Member Stats</NavItem>
          </LinkContainer>
          <LinkContainer to={{pathname: '/records'}}>
            <NavItem>Records</NavItem>
          </LinkContainer>
        </Nav>
      </Navbar> 
    );
  }
}

export default Navigation;