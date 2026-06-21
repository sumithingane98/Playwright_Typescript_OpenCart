import {Page, expect, Locator } from '@playwright/test'

export class SearchResultPage{

    private readonly page: Page;
    private readonly searchPageHeader: Locator;
    private readonly searchProducts: Locator;

    constructor(page: Page){
        this.page = page;
        this.searchPageHeader = page.locator("#content h1");
        this.searchProducts = page.locator("h4 a");
    }

    async isProductExist(productName: string): Promise<boolean>{
        const count = await this.searchProducts.count();
        if(count > 0){
            for(let i = 0; i < count; i++){
                const product = this.searchProducts.nth(i);
                const title = await product.textContent();
                if(title === productName){
                    console.log("Product found..!!!")
                    return true;
                }
            }
        }
        console.log("Empty product list..!!!")
        return false;
    }


    async selectProduct(productName: string): Promise<void>{
        const count = await this.searchProducts.count();
        if(count > 0){
            for(let i = 0; i < count; i++){
                const product = this.searchProducts.nth(i);
                const title = await product.textContent();
                if(title === productName){
                    console.log("Product found..!!!")
                    await product.click();
                    break;
                }
            }
        }
        console.log("Empty product list..!!!")
    }

    async isSearchResultPageExists(): Promise<boolean>{
        try{
            await expect(this.searchPageHeader).toBeVisible({timeout: 5000});
            return true;
        }catch (error){
             console.log(`Exception occurred while checking if header exists: ${error}`);
            return false;
        }
        
    }

    async getHeaderText(): Promise<string> {
        return await this.searchPageHeader.textContent() ?? '' ;
    }


}
