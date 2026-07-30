import { LightningElement, wire } from 'lwc';

import getCountries from '@salesforce/apex/CountryController.getCountries';
import getCountryCapital from '@salesforce/apex/CountryController.getCountryCapital'
import getCountriesTest from '@salesforce/apex/CountryController.getCountriesTest';
import getStates from '@salesforce/apex/CountryController.getStates';
import getStateCapital from '@salesforce/apex/CountryController.getStateCapital';



export default class CountryState extends LightningElement {
    countryOptions = [];
    stateOptions = [];
    isLoading = false;
    countryCapital;
    isCountrySelected = false;
    isStateSelected = false;
    stateCapital;

    async connectedCallback(){
        await this.loadCountries();
    }
    async loadCountries(){
        if (this.isLoading ){
            return;
        } else {
            this.isLoading = true;
        }
        try {
            const data = await getCountries();
            if (data){
                this.countryOptions = data.map(country => {
                return {
                    label: country.Name,
                    value: country.Id
                };
            });
            }
        }
        catch (error){
            console.log('Error loading countries', error);
        }
        finally{
            this.isLoading = false;
        }
    }

    async loadCountryCapital(countryId){
        this.countryCapital = await(getCountryCapital({
            countryId
        }))
    }

    async loadStates(countryId){
        try{
            const data = await getStates({countryId});
            if (data) {
                this.stateOptions = data.map(state =>{
                    return {
                        label : state.Name,
                        value : state.Id
                    };
                });
            }
        }
        catch (error){
            console.log('Error in loadStates method')
        }
    }

    async loadStateCapital(stateId) {
        const data = await getStateCapital({stateId});
        if (data) {
            this.stateCapital = data;
        }
    }

    handleCountryChange(event) {
        this.selectedCountry = event.detail.value;
        this.isCountrySelected = true;
        this.loadCountryCapital(this.selectedCountry);
        this.loadStates(this.selectedCountry);
    }

    handleStateChange(event) {
        this.selectedState = event.detail.value;
        this.isStateSelected = true;
        this.loadStateCapital(this.selectedState);
    }
}