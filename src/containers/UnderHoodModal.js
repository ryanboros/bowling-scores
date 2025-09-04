import React, {PropTypes} from 'react';
import { Button, Modal, Table } from 'react-bootstrap';

import ToolsTable from '../components/ToolsTable';
import * as constants from '../constants';

class UnderHoodModal extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    const { close, show } = this.props;

    return (
      <Modal show={show} onHide={close}>
        <Modal.Header>
          <Modal.Title className="pull-left">Under the Hood</Modal.Title>
          <Button className="pull-right" 
              bsStyle="link" 
              onClick={close}
              aria-label="Close">
            <span aria-hidden="true">X</span>
          </Button>
        </Modal.Header>
        <Modal.Body>
          <p>The following are the frameworks, libraries, plugins and other tools that were utilized in this demo.</p>
          <ToolsTable
              title="Design/Layout"
              tools={constants.DESIGN_LAYOUT} />
          <ToolsTable
              title="Frameworks/Libraries/Plugins"
              tools={constants.LIBS_PLUGINS} />
        </Modal.Body>
        <Modal.Footer>
          <Button onClick={close}>Close</Button>
        </Modal.Footer>
      </Modal>
    );
  }
}

UnderHoodModal.propTypes = {
  close: PropTypes.func,
  show: PropTypes.bool
};

export default UnderHoodModal;