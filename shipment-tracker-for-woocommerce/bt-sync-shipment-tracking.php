<?php

/**
 * The plugin bootstrap file
 *
 * This file is read by WordPress to generate the plugin information in the plugin
 * admin area. This file also includes all of the dependencies used by the plugin,
 * registers the activation and deactivation functions, and defines a function
 * that starts the plugin.
 *
 * @link              https://amitmittal.tech
 * @since             1.0.0
 * @package           Bt_Sync_Shipment_Tracking
 *
 * @wordpress-plugin
 * Plugin Name:       Shipment Tracker for Woocommerce
 * Plugin URI:        https://shipment-tracker-for-woocommerce.bitss.tech/
 * Description:       Most comprehensive shipment tracking plugin that extends your woocommerce store with shipment related features. Keeps you & your customers informed about shipment movement.
 * Version:           1.6.0
 * Author:            Bitss Techniques
 * Author URI:        https://shipment-tracker-for-woocommerce.bitss.tech
 * License:           GPL-2.0+
 * License URI:       http://www.gnu.org/licenses/gpl-2.0.txt
 * Text Domain:       bt-sync-shipment-tracking
 * Requires Plugins: woocommerce
 */

// If this file is called directly, abort.
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
if ( ! defined( 'WPINC' ) ) {
	die;
}
//ini_set('display_errors', '1');
//ini_set('display_startup_errors', '1');
/**
 * Currently plugin version.
 * Start at version 1.0.0 and use SemVer - https://semver.org
 * Rename this for your plugin and update it as you release new versions.
 */

if ( ! function_exists( 'bt_sst_get_manual_default_courier_names' ) ) {
	/**
	 * Lazily load default + custom manual courier names for the settings dropdown.
	 *
	 * @return array
	 */
	function bt_sst_get_manual_default_courier_names() {
		static $cached = null;
		if ( null !== $cached ) {
			return $cached;
		}

		$couriers    = get_option( 'bt_sst_manual_coriures_names_array', array() );
		$json_file   = plugin_dir_path( __FILE__ ) . 'admin/custom_coriures_list.json';
		$json_data   = array();
		if ( file_exists( $json_file ) ) {
			$raw     = file_get_contents( $json_file );
			$decoded = json_decode( $raw, true );
			if ( is_array( $decoded ) ) {
				$json_data = $decoded;
			}
		}

		if ( is_array( $couriers ) && ! empty( $couriers ) ) {
			$combined_data = array_merge( $json_data, $couriers );
		} else {
			$combined_data = $json_data;
		}

		$default_manual_courier_name = array( ' ' => 'Select Courier Company' );
		foreach ( $combined_data as $value ) {
			if ( ! empty( $value['company_name'] ) ) {
				$default_manual_courier_name[ $value['company_name'] ] = $value['company_name'];
			}
		}

		$cached = $default_manual_courier_name;
		return $cached;
	}
}

define( 'Carbon_Fields\URL', trailingslashit( plugin_dir_url( __FILE__ ) ) . 'vendor/htmlburger/carbon-fields/' );//fix for Bitnami installations.
define( 'BT_SYNC_SHIPMENT_TRACKING_VERSION', '1.6.0' );
define( 'BT_SHIPPING_PROVIDERS', array('delhivery' =>'Delhivery','nimbuspost' => 'Nimbuspost (Deprecated)','nimbuspost_new' => 'Nimbuspost','shipmozo'=>'Shipmozo','shiprocket' => 'Shiprocket', 'xpressbees' => 'Xpressbees', 'manual' =>'Custom Shipping', 'fship' => 'Fship','ekart' => 'Ekart','courierkaro' => 'Courier Karo','proship' => 'Proship', 'ithink' => 'iThink Logistic', 'shipway' => 'Shipway') );
define( 'BT_SHIPPING_PROVIDERS_WITH_NONE', array('none' =>'none','delhivery' =>'Delhivery', 'nimbuspost' => 'Nimbuspost (OLD)','nimbuspost_new' => 'Nimbuspost(NEW)','shipmozo'=>'Shipmozo','shiprocket' => 'Shiprocket', 'xpressbees' => 'Xpressbees','manual' =>'Custom Shipping' , 'fship' => 'Fship','ekart' => 'Ekart','courierkaro' => 'Courier Karo','proship' => 'Proship','ithink' => 'iThink Logistic', 'shipway' => 'Shipway') );
define( 'BT_SHIPPING_STATUS', array('pending-pickup' => 'Pending pickup', 'out-for-pickup' => 'Out for pickup', 'in-transit' =>'In Transit', 'out-for-delivery' => 'Out for delivery', 'delivered' => 'Delivered', 'canceled' =>'Canceled', 'rto-in-transit' =>'RTO in Transit', 'rto-delivered' =>'RTO Delivered') );
define( 'BT_SYNC_SHIPMENT_TRACKING_PREMIUM_PURCHASE_URL', 'https://shipment-tracker-for-woocommerce.bitss.tech/pricing-plans/' );
/**
 * The code that runs during plugin activation.
 * This action is documented in includes/class-bt-sync-shipment-tracking-activator.php
 */
function activate_bt_sync_shipment_tracking() {
	require_once plugin_dir_path( __FILE__ ) . 'includes/class-bt-sync-shipment-tracking-activator.php';
	Bt_Sync_Shipment_Tracking_Activator::activate();
}
add_action( 'admin_notices', 'bt_sst_woocommerce_not_installed_notice' );
function bt_sst_woocommerce_not_installed_notice(){
	if( get_transient( 'bt-sst-woocommerce-not-installed-notice' ) ){
	   ?>
	   <div class="updated error is-dismissible">
		   <p>Shipment Tracker requires Woocommerce to be installed and activated. Just so you know!</p>
	   </div>
	   <?php
	   delete_transient( 'bt-sst-woocommerce-not-installed-notice' );
   }
}

/**
 * The code that runs during plugin deactivation.
 * This action is documented in includes/class-bt-sync-shipment-tracking-deactivator.php
 */
function deactivate_bt_sync_shipment_tracking() {
	require_once plugin_dir_path( __FILE__ ) . 'includes/class-bt-sync-shipment-tracking-deactivator.php';
	Bt_Sync_Shipment_Tracking_Deactivator::deactivate();
}

register_activation_hook( __FILE__, 'activate_bt_sync_shipment_tracking' );
register_deactivation_hook( __FILE__, 'deactivate_bt_sync_shipment_tracking' );

/**
 * The core plugin class that is used to define internationalization,
 * admin-specific hooks, and public-facing site hooks.
 */
require plugin_dir_path( __FILE__ ) . 'includes/class-bt-sync-shipment-tracking.php';

//add settings link in plugin lising
add_filter( 'plugin_action_links_' . plugin_basename(__FILE__), 'bt_sst_add_action_links' );

function bt_sst_add_action_links ( $actions ) {
   if(bt_sst_is_woocommerce_activated()){
		$mylinks = array(
			'<a href="' . admin_url( 'admin.php?page=crb_carbon_fields_container_shipment_tracking.php' ) . '">Settings</a>',
		);
		$actions = array_merge( $actions, $mylinks );
	}
   return $actions;
}

if ( ! function_exists( 'bt_sst_is_woocommerce_activated' ) ) {
	function bt_sst_is_woocommerce_activated() {
		//if ( class_exists( 'woocommerce' ) ) { return true; } else { return false; }
		include_once( ABSPATH . 'wp-admin/includes/plugin.php' );
		return is_plugin_active( 'woocommerce/woocommerce.php' );
	}
}

/**
 * Begins execution of the plugin.
 *
 * Since everything within the plugin is registered via hooks,
 * then kicking off the plugin from this point in the file does
 * not affect the page life cycle.
 *
 * @since    1.0.0
 */
function run_bt_sync_shipment_tracking() {
	if(bt_sst_is_woocommerce_activated()){
		delete_transient( 'bt-sst-woocommerce-not-installed-notice' );
		$plugin = new Bt_Sync_Shipment_Tracking();
		$plugin->run();
	}else{
		set_transient( 'bt-sst-woocommerce-not-installed-notice', true, 0 );
	}

}
add_action( 'before_woocommerce_init', function() {
    if ( class_exists( '\Automattic\WooCommerce\Utilities\FeaturesUtil' ) ) {
        \Automattic\WooCommerce\Utilities\FeaturesUtil::declare_compatibility( 'cart_checkout_blocks', __FILE__, false );
    }
} );
run_bt_sync_shipment_tracking();