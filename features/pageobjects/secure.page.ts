import { $ } from '@wdio/globals'
import Page from './page';


class SecurePage extends Page {

    public get flashAlert() {
        return $(`//h3[@data-test='error']`);
    }
}

export default new SecurePage();
