import { LightningElement, wire } from 'lwc';

import {graphql, gql} from 'lightning/graphql'

const GET_COUNTRIES = gql`
    query GetCountries {
        uiapi {
            query {
                Country__c {
                    edges {
                        node {
                            Id
                            Name {
                                value
                            }
                        }
                    }
                }
            }
        }
    }
`;

const GET_COUNTRY_CAPITAL = gql`

`;

export default class CountryState extends LightningElement {

    countryOptions = [];

    @wire(graphql, {
        query: GET_COUNTRIES
    })
    wiredCountries({ data, errors }) {
        if (data) {
            const countries = data.uiapi.query.Country__c.edges;

            this.countryOptions = countries.map(item => {
            return {
                label: item.node.Name.value,
                value: item.node.Id
            };
});
        }

        if (errors) {
            console.error(errors);
        }
    }

}