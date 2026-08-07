import { LightningElement, wire } from 'lwc';
import { graphql, gql } from 'lightning/graphql';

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
    query GetCountryCapital($countryId: ID!) {
        uiapi {
            query {
                Country__c(where: { Id: { eq: $countryId } }) {
                    edges {
                        node {
                            Capital__c {
                                value
                            }
                        }
                    }
                }
            }
        }
    }
`;

const GET_STATES = gql`
    query GetStates($countryId: ID!) {
        uiapi {
            query {
                State__c(where: { Country__c: { eq: $countryId } }) {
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

const GET_STATE_CAPITAL = gql`
    query GetStateCapital($stateId: ID!) {
        uiapi {
            query {
                State__c(where: { Id: { eq: $stateId } }) {
                    edges {
                        node {
                            Capital__c {
                                value
                            }
                        }
                    }
                }
            }
        }
    }
`;

export default class CountryState extends LightningElement {
    countryOptions = [];
    stateOptions = [];
    selectedCountry = '';
    selectedState = '';
    countryCapital = '';
    stateCapital = '';
    isCountrySelected = false;
    isStateSelected = false;
    countryCapitalVariables = { countryId: '' };
    stateVariables = { countryId: '' };
    stateCapitalVariables = { stateId: '' };

    @wire(graphql, { query: GET_COUNTRIES })
    wiredCountries({ data, errors }) {
        if (data) {
            this.countryOptions = data.uiapi.query.Country__c.edges.map((item) => ({
                label: item.node.Name.value,
                value: item.node.Id
            }));
        } else if (errors) {
            console.error('Error loading countries', errors);
        }
    }

    @wire(graphql, { query: GET_COUNTRY_CAPITAL, variables: '$countryCapitalVariables' })
    wiredCountryCapital({ data, errors }) {
        if (data) {
            const edges = data.uiapi.query.Country__c.edges;
            this.countryCapital = edges.length ? edges[0].node.Capital__c.value : '';
        } else if (errors) {
            console.error('Error loading country capital', errors);
            this.countryCapital = '';
        }
    }

    @wire(graphql, { query: GET_STATES, variables: '$stateVariables' })
    wiredStates({ data, errors }) {
        if (data) {
            this.stateOptions = data.uiapi.query.State__c.edges.map((item) => ({
                label: item.node.Name.value,
                value: item.node.Id
            }));
        } else if (errors) {
            console.error('Error loading states', errors);
            this.stateOptions = [];
        }
    }

    @wire(graphql, { query: GET_STATE_CAPITAL, variables: '$stateCapitalVariables' })
    wiredStateCapital({ data, errors }) {
        if (data) {
            const edges = data.uiapi.query.State__c.edges;
            this.stateCapital = edges.length ? edges[0].node.Capital__c.value : '';
        } else if (errors) {
            console.error('Error loading state capital', errors);
            this.stateCapital = '';
        }
    }

    handleCountryChange(event) {
        this.selectedCountry = event.detail.value;
        this.countryCapital = '';
        this.selectedState = '';
        this.stateOptions = [];
        this.stateCapital = '';
        this.isCountrySelected = Boolean(this.selectedCountry);
        this.isStateSelected = false;
        this.countryCapitalVariables = { countryId: this.selectedCountry };
        this.stateVariables = { countryId: this.selectedCountry };
        this.stateCapitalVariables = { stateId: '' };
    }

    handleStateChange(event) {
        this.selectedState = event.detail.value;
        this.isStateSelected = Boolean(this.selectedState);
        this.stateCapital = '';
        this.stateCapitalVariables = { stateId: this.selectedState };
    }
}
