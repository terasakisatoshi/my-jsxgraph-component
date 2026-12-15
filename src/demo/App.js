/* eslint no-magic-numbers: 0 */
import React, {Component} from 'react';

import { JXGBoard } from '../lib';

class App extends Component {

    constructor() {
        super();
        this.state = {
            value: ''
        };
        this.setProps = this.setProps.bind(this);
    }

    setProps(newProps) {
        this.setState(newProps);
    }

    render() {
        return (
            <div>
                <JXGBoard
                    id="jsxgraph-demo"
                    example={0}
                    style={{width: '600px', height: '400px'}}
                    setProps={this.setProps}
                    {...this.state}
                />
            </div>
        )
    }
}

export default App;
