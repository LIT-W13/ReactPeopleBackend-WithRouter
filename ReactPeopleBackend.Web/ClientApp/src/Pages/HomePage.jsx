import React from 'react';
import PersonRow from '../components/PersonRow';
import axios from 'axios';
import { produce } from 'immer';
import { Link } from 'react-router-dom';

class HomePage extends React.Component {
    state = {
        people: [],
        peopleToDelete: [],
        isLoading: false
    }

    componentDidMount = () => {
        this.refreshPeople();
    }

    refreshPeople = async () => {
        this.setState({ isLoading: true });
        let { data } = await axios.get('/api/people/getall');
        this.setState({ people: data, isLoading: false });
    }

    onDeleteClick = async id => {
        await axios.post('/api/people/delete', { id });
        await this.refreshPeople();
    }

    onSetToDeleteChange = id => {
        const { peopleToDelete } = this.state;
        let newPeopleToDelete;
        if (peopleToDelete.includes(id)) {
            newPeopleToDelete = peopleToDelete.filter(i => i !== id);
        } else {
            newPeopleToDelete = [...peopleToDelete, id];
        }

        this.setState({ peopleToDelete: newPeopleToDelete });
    }

    onDeleteAllClick = async () => {
        await axios.post('/api/people/deletemany', { ids: this.state.peopleToDelete });
        await this.refreshPeople();
    }

    checkAll = () => {
        this.setState({ peopleToDelete: this.state.people.map(p => p.id) });
    }

    unCheckAll = () => {
        this.setState({ peopleToDelete: [] });
    }

    render() {
        const { isLoading } = this.state;
        return (
            <div className="container" style={{ marginTop: 120 }}>
                <Link to='/add'>
                    <button className='btn btn-primary w-100'>Add</button>
                </Link>
                <table className="table table-hover table-striped table-bordered">
                    <thead>
                        <tr>
                            <th style={{ width: '15%' }}>
                                <button onClick={this.onDeleteAllClick} className="btn btn-danger w-100">Delete All</button>
                                <button onClick={this.checkAll} className="btn btn-outline-danger w-100 mt-2">Check All</button>
                                <button onClick={this.unCheckAll} className="btn btn-outline-danger w-100 mt-2">Uncheck All</button>
                            </th>
                            <th>First Name</th>
                            <th>Last Name</th>
                            <th>Age</th>
                            <th>Edit/Delete</th>
                        </tr>
                    </thead>
                    <tbody>
                        {isLoading && <h1>Loading...</h1>}
                        {!isLoading && this.state.people.map(p =>
                            <PersonRow
                                key={p.id}
                                person={p}
                                onEditClick={() => this.onEditClick(p)}
                                onDeleteClick={() => this.onDeleteClick(p.id)}
                                isSetToDelete={this.state.peopleToDelete.includes(p.id)}
                                onSetToDeleteChange={() => this.onSetToDeleteChange(p.id)}
                            />)}
                    </tbody>
                </table>
            </div>
        )
    }
}

export default HomePage;