import { LightningElement, wire } from 'lwc';

import getCountries from '@salesforce/apex/CountryController.getCountries';
import getCountryCapital from '@salesforce/apex/CountryController.getCountryCapital'
import getCountriesTest from '@salesforce/apex/CountryController.getCountriesTest';
import getStates from '@salesforce/apex/CountryController.getStates';
import getStateCapital from '@salesforce/apex/CountryController.getStateCapital';



export default class CountryState extends LightningElement {
    
    selectedCountry;
    selectedState;
    countryCapital;
    stateCapital;
    isCountrySelected = false;
    isStateSelected = false;


    countryOptions = [];
    
    stateOptions = [];

    @wire(getCountriesTest)
    wiredCountriesTest({data, error}) {
        
    }

    @wire(getCountries)
    wiredCountries({data, error}) {
        if (data) {
            this.countryOptions = data.map(country =>{
                return {
                    label: country.Name,
                    value: country.Id
                };
            })
        }
        else if (error) {
            alert('error on get countries');
        }
    }

   @wire(getStates, {countryId:'$selectedCountry'})
   wiredgetStates({data,error}) {
    console.log('Data==>'+ JSON.stringify(data));
    if (data) {
        this.stateOptions = data.map(state =>{
            return {
                label : state.Name,
                value : state.Id
            }
        });
    }
   } 

   @wire(getCountryCapital, {countryId:'$selectedCountry'})
   wiredCountryCapital({data,error}) {
    if (data) {
        this.countryCapital = data;
    }
   }
   //JGM CODE
   @wire(getStateCapital, {stateId:'$selectedState'})
   wiredStateCapital({data,error}) {
    console.log('getStateCapital loaded' +  ' data ='+JSON.stringify(data));
    if (data) {
        this.stateCapital = data;
    }
   }

    handleCountryChange(event) {
        this.selectedCountry = event.detail.value;
        this.isCountrySelected = true;
        this.selectedState = null;
    }

    handleStateChange(event){
        this.selectedState = event.detail.value;
        this.isStateSelected = true;
    }
}