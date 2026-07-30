public with sharing class CountryController {
  @AuraEnabled(cacheable=true)
    public static List<Country__c> getCountries(){
        System.debug('getCountries loaded');
        List<Country__c> countryList= [
            SELECT Id, Name
            FROM Country__c
            ORDER BY Name
            ];
            return countryList;
    }

    @AuraEnabled(cacheable=true)
    public static List<State__c> getStates(Id countryId){
        System.debug('getCountryStates loaded');
        System.debug('Country Id ===>'+countryId);
        List<State__c> countryStates = [
            SELECT Id, Name
            FROM State__c
            //WHERE  Country__c =: countryId
            WHERE  Country__r.Id =: countryId
            ORDER BY Name
            ];
            return countryStates; //hellox
    }
  
    @AuraEnabled(cacheable=true)
    public static String getStateCapital(Id stateId){
        try {
            System.debug('StateId==>'+stateId);
            List<State__c> states = [
            SELECT Id, Name, Capital__c
            FROM State__c
            WHERE Id =: stateId
            LIMIT 1
            ];
            return states[0].Capital__c;    
        } catch (Exception e) {
            System.debug('Error in getStateCapital method');
            System.debug(e.getMessage());
            return null;
        }    
    }


    @AuraEnabled(cacheable=true)
    public static string getCountryCapital(Id countryId){
        System.debug('getCountryCapital loaded');
        List<Country__c> countryCapitalList= [
            SELECT Id, Name, Capital__c
            FROM Country__c
            WHERE Id =: countryId
            LIMIT 1
            ];
            if (countryCapitalList.size()>0){
                System.debug('countryCapitalList[0].Capital__c ='+countryCapitalList[0].Capital__c);
                return countryCapitalList[0].Capital__c;
            }
            System.debug('return null');
            return null;
    }

    @AuraEnabled(cacheable=true)
    public static List<Country__c> getCountriesTest(){
        System.debug('getCountriesTest loaded ');
        List<Country__c> countryList= [
            SELECT Id, Name
            FROM Country__c
            ORDER BY Name
            ];
            return countryList;
    }

}