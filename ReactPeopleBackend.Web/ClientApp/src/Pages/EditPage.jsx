import React, { Component } from "react";
import axios from "axios";
import withRouter from '../withRouter';


class EditPage extends React.Component {

    state = {
        person: {
            firstName: '',
            lastName: '',
            age: '',
            id: ''
        }
    }

    componentDidMount = async () => {
        const { data } = await axios.get(`/api/people/get?id=${this.props.params.id}`);
        this.setState({ person: data });
    }

    onTextChange = e => {
        const copy = { ...this.state.person };
        copy[e.target.name] = e.target.value;
        this.setState({ person: copy });
    }

    onUpdateClick = async () => {
        await axios.post('/api/people/update', this.state.person);
        this.props.navigate('/');
    }

    render() {
        const { firstName, lastName, age } = this.state.person;
        return (
            <div className="row">
                <div className="col-md-6 offset-md-3 card bg-light p-4" style={{ marginTop: 200 }}>
                    <input type="text" onChange={this.onTextChange} value={firstName} name='firstName' className="form-control" placeholder="First Name" />
                    <br />
                    <input type="text" onChange={this.onTextChange} value={lastName} name='lastName' className="form-control" placeholder="Last Name" />
                    <br />
                    <input type="text" onChange={this.onTextChange} value={age} name='age' className="form-control" placeholder="Age" />
                    <br />
                    <button onClick={this.onUpdateClick} className="btn btn-warning btn-block">Update</button>
                </div>
            </div>
        )
    }
}

//you need this on components/pages where you need
//access to the router parameters (e.g. /editperson/:id)
//or you need to do a redirect....
export default withRouter(EditPage); 