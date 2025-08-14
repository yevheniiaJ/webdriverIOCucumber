import { $ } from '@wdio/globals'
import Page from './page';


class LoginPage extends Page {

    public get btnSubmit() {
        return $(`//input[@id='login-button']`);
    }

    public open() {
        return super.open('');
    }
}

export default new LoginPage();
