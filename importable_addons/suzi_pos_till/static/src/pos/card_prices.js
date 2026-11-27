/** @odoo-module **/
import { patch } from "@web/core/utils/patch";
import { ProductScreen } from "@point_of_sale/app/screens/product_screen/product_screen";

patch(ProductScreen.prototype, {
    suziUnitPrice(template) {
        const order = this.pos.getOrder();
        const pricelist = order?.pricelist_id || this.pos.config.pricelist_id;
        const fiscalPosition = order?.fiscal_position_id || this.pos.config.default_fiscal_position_id;
        const product = template.product_variant_ids.length === 1 ? template.product_variant_ids[0] : template;
        const tax = product.getTaxDetails({ overridedValues: { pricelist, fiscalPosition } });
        const price = this.pos.config.iface_tax_included === "total" ? tax.total_included : tax.total_excluded;
        return this.env.utils.formatCurrency(price);
    },
});
