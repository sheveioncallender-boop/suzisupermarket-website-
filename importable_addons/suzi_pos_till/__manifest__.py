{
    'name': "Suzi's Supermarket POS Till",
    'summary': 'Full product names, selling prices and a QZ Tray cash drawer button',
    'version': '19.0.1.1.2',
    'category': 'Sales/Point of Sale',
    'author': 'Spxcorp Limited',
    'license': 'LGPL-3',
    'depends': ['point_of_sale'],
    'assets': {
        'point_of_sale._assets_pos': [
            'suzi_pos_till/static/src/pos/full_names.css',
            'suzi_pos_till/static/src/pos/card_prices.js',
            'suzi_pos_till/static/src/pos/card_prices.xml',
            'suzi_pos_till/static/src/pos/suzi_receipt.xml',
            'suzi_pos_till/static/src/pos/receipt_print.css',
            'suzi_pos_till/static/src/pos/drawer_bridge.js',
            'suzi_pos_till/static/src/pos/drawer.js',
            'suzi_pos_till/static/src/pos/drawer.xml',
        ],
    },
    'installable': True,
}
