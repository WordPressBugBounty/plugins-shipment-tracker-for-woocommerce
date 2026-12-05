<?php

if ( ! defined( 'ABSPATH' ) ) exit;


class Bt_Sync_Shipment_Tracking_Rest {

    /**
     * The ID of this plugin.
     *
     * @since    1.0.0
     * @access   private
     * @var      string    $plugin_name    The ID of this plugin.
	 */
	private $plugin_name;

	/**
	 * The version of this plugin.
	 *
	 * @since    1.0.0
	 * @access   private
	 * @var      string    $version    The current version of this plugin.
	 */
    private $version;

    private $rest_route;

    private $rest_route_cart;

    private $rest_functions;

    private $rest_route_shiprocket;

    private $rest_route_shipmozo;
    private $rest_route_nimbuspost;
    private $rest_route_xpressbees;
    private $rest_route_manual;
    private $rest_route_ship24;
    private $rest_route_nimbuspost_new;
    private $rest_route_ekart;
    private $rest_route_courierkaro;
    private $rest_route_delhivery;
    private $rest_route_proship;
    private $rest_route_shipway;

	/**
	 * Initialize the class and set its properties.
	 *
	 * @since    1.0.0
	 * @param      string    $plugin_name       The name of the plugin.
	 * @param      string    $version    The version of this plugin.
	 */
	public function __construct( $plugin_name, $version, $shiprocket, $shyplite, $nimbuspost, $manual, $xpressbees, $shipmozo, $nimbuspost_new, $ship24, $ekart, $courierkaro, $delhivery, $proship = null, $shipway = null ) {

        require_once plugin_dir_path( dirname( __FILE__ ) ) . 'includes/class-bt-sync-shipment-tracking-rest-functions.php';

		$this->plugin_name = $plugin_name;
		$this->version = "v1.0.0";
        $this->rest_route = "bt-sync-shipment-tracking";
        $this->rest_route_shiprocket = "bt-sync-shipment-tracking-shiprocket";
        $this->rest_route_nimbuspost = "bt-sync-shipment-tracking-nimbuspost";
        $this->rest_route_nimbuspost_new = "bt-sync-shipment-tracking-nimbuspost-new";
        $this->rest_route_xpressbees = "bt-sync-shipment-tracking-xpressbees";
        $this->rest_route_shipmozo = "bt-sync-shipment-tracking-shipmozo";
        $this->rest_route_manual = "bt-sync-shipment-tracking-manual";
        $this->rest_route_ship24 = "bt-sync-shipment-tracking-ship24";
        $this->rest_route_ekart = "bt-sync-shipment-tracking-ekart";
        $this->rest_route_delhivery = "bt-sync-shipment-tracking-delhivery";
        $this->rest_route_courierkaro = "bt-sync-shipment-tracking-courierkaro";
        $this->rest_route_proship = "bt-sync-shipment-tracking-proship";
        $this->rest_route_shipway = "bt-sync-shipment-tracking-shipway";

        $this->rest_functions = new Bt_Sync_Shipment_Tracking_Rest_Functions($shiprocket,$shyplite,$nimbuspost, $manual, $xpressbees,$shipmozo,$nimbuspost_new, $ship24, $ekart, $courierkaro, $delhivery, $proship, $shipway);
    }

    public function rest_shiprocket_webhook(){
        register_rest_route( $this->rest_route_shiprocket . '/' . $this->version , 'webhook_receiver', array(
            'methods' => 'POST',
            'callback' => array($this->rest_functions,"shiprocket_webhook_receiver"),
            'permission_callback' => array($this, 'shiprocket_permission_callback'),
        ));

        $random_rest_route = get_option( 'bt-sync-shipment-tracking-random-route' );
        if(!empty($random_rest_route)){
            register_rest_route( $random_rest_route ,$random_rest_route, array(
                'methods' => 'POST',
                'callback' => array($this->rest_functions,"shiprocket_webhook_receiver"),
                'permission_callback' => '__return_true',
            ));
        }

    }
    public function apex_create_wc_order(){
      register_rest_route('apex/v1', '/create-order', [
            'methods'  => 'POST',
            'callback' => array($this->rest_functions,"webhook_receiver_apex_create_wc_order"),
            'permission_callback' => array($this, 'apex_permission_callback'),
        ]);
    }
     
    public function rest_shipmozo_webhook(){
        register_rest_route( $this->rest_route_shipmozo . '/' . $this->version , 'webhook_receiver', array(
            'methods' => 'POST',
            'callback' => array($this->rest_functions,"shipmozo_webhook_receiver"),
            'permission_callback' => array($this, 'shipmozo_permission_callback'),
        ));

    }

    function generate_random_webhook_string(){
        $random_rest_route = get_option( 'bt-sync-shipment-tracking-random-route' );
        if($random_rest_route==false){
            $random_rest_route = $this->getRandomBytes();
            update_option('bt-sync-shipment-tracking-random-route',$random_rest_route);
        }
    }

    function generate_random_webhook_secret_key(){
        $random_rest_secret = get_option( 'bt-sync-shipment-tracking-random-secret-key' );
        if($random_rest_secret==false){
            $random_rest_secret = $this->getRandomBytes();
            update_option('bt-sync-shipment-tracking-random-secret-key',$random_rest_secret);
        }

        $provider_secret_keys = array(
            'bt_sst_delhivery_webhook_secretkey',
            'bt_sst_nimbuspost_webhook_secretkey',
            'bt_sst_xpressbees_webhook_secretkey',
            'bt_sst_manual_webhook_secretkey',
            'bt_sst_ship24_webhook_secretkey',
            'bt_sst_proship_webhook_secretkey',
            'bt_sst_shipway_webhook_secretkey',
            'bt_sst_shipmozo_webhook_secretkey',
            'bt_sst_courier_karo_webhook_secretkey',
            'bt_sst_ekart_webhook_secretkey',
            'bt_sst_shiprocket_webhook_secretkey',
        );

        foreach ( $provider_secret_keys as $secret_key ) {
            $key_val = get_option( $secret_key );
            if ( empty( $key_val ) ) {
                $key_val = get_option( '_' . $secret_key );
            }
            if ( empty( $key_val ) && function_exists( 'carbon_get_theme_option' ) ) {
                $key_val = carbon_get_theme_option( $secret_key );
            }
            if ( ! empty( $key_val ) ) {
                continue;
            }

            $key_val = $this->getRandomBytes();
            if ( function_exists( 'carbon_set_theme_option' ) ) {
                carbon_set_theme_option( $secret_key, $key_val );
            }
            update_option( $secret_key, $key_val );
            update_option( '_' . $secret_key, $key_val );
        }
    }

    function generate_random_manual_webhook_secret_key(){
        $random_rest_secret = get_option( 'bt-sync-shipment-tracking-random-manual-secret-key' );
        if($random_rest_secret==false){
            $random_rest_secret = $this->getRandomBytes();
            update_option('bt-sync-shipment-tracking-random-manual-secret-key',$random_rest_secret);
        }

        $existing = get_option( 'bt_sst_manual_webhook_secretkey' );
        if ( empty( $existing ) ) {
            $existing = get_option( '_bt_sst_manual_webhook_secretkey' );
        }
        if ( empty( $existing ) ) {
            //generate/set manual secret key only when missing
            if ( function_exists( 'carbon_set_theme_option' ) ) {
                carbon_set_theme_option( 'bt_sst_manual_webhook_secretkey', $random_rest_secret);
            }
            update_option( 'bt_sst_manual_webhook_secretkey', $random_rest_secret );
            update_option( '_bt_sst_manual_webhook_secretkey', $random_rest_secret );
        }
    }

    function getRandomBytes($length = 16)
    {
        if (function_exists('random_bytes')) {
            $bytes = random_bytes($length / 2);
        } else {
            $bytes = openssl_random_pseudo_bytes($length / 2);
        }
        return bin2hex($bytes);
    }

    public function rest_shyplite(){
        register_rest_route( $this->rest_route . '/' . $this->version , 'shyplite', array(
            'methods' => 'GET',
            'callback' => array($this->rest_functions,"rest_shyplite"),
            'permission_callback' => array($this, 'shyplite_permission_callback'),
        ));
    }

    public function rest_nimbuspost_webhook(){
        $enabled_shipping_providers = carbon_get_theme_option( 'bt_sst_enabled_shipping_providers' );
        if(is_array($enabled_shipping_providers) && in_array('nimbuspost',$enabled_shipping_providers)){
            register_rest_route( $this->rest_route_nimbuspost . '/' . $this->version , 'webhook_receiver', array(
                'methods' => 'POST',
                'callback' => array($this->rest_functions,"nimbuspost_webhook_receiver"),
                'permission_callback' => array($this, 'nimbuspost_permission_callback'),
            ));
        }

        if(is_array($enabled_shipping_providers) && in_array('nimbuspost_new',$enabled_shipping_providers)){
            register_rest_route( $this->rest_route_nimbuspost_new . '/' . $this->version , 'webhook_receiver', array(
                'methods' => 'POST',
                'callback' => array($this->rest_functions,"nimbuspost_webhook_receiver_new"),
                'permission_callback' => array($this, 'nimbuspost_new_permission_callback'),
            ));
        }

    }

    public function rest_xpressbees_webhook(){
        register_rest_route( $this->rest_route_xpressbees . '/' . $this->version , 'webhook_receiver', array(
            'methods' => 'POST',
            'callback' => array($this->rest_functions,"xpressbees_webhook_receiver"),
            'permission_callback' => array($this, 'xpressbees_permission_callback'),
        ));
    }
    public function rest_ship24_webhook(){
        register_rest_route( $this->rest_route_ship24 . '/' . $this->version , 'webhook_receiver', array(
            'methods' => 'POST',
            'callback' => array($this->rest_functions,"ship24_webhook_receiver"),
            'permission_callback' => array($this, 'ship24_permission_callback'),
        ));
    }

    public function rest_ekart_webhook(){
        register_rest_route( $this->rest_route_ekart . '/' . $this->version , 'webhook_receiver', array(
            'methods' => 'POST',
            'callback' => array($this->rest_functions,"ekart_webhook_receiver"),
            'permission_callback' => array($this, 'ekart_permission_callback'),
        ));
    }
    public function rest_delhivery_webhook(){
        register_rest_route( $this->rest_route_delhivery . '/' . $this->version , 'webhook_receiver', array(
            'methods' => 'POST',
            'callback' => array($this->rest_functions,"delhivery_webhook_receiver"),
            'permission_callback' => array($this, 'delhivery_permission_callback'),
        ));
    }
    public function rest_proship_webhook(){
        register_rest_route( $this->rest_route_proship . '/' . $this->version , 'webhook_receiver', array(
            'methods' => 'POST',
            'callback' => array($this->rest_functions,"proship_webhook_receiver"),
            'permission_callback' => array($this, 'proship_permission_callback'),
        ));
    }

    public function rest_manual_webhook(){
        register_rest_route( $this->rest_route_manual . '/' . $this->version , 'webhook_receiver', array(
            'methods' => 'POST',
            'callback' => array($this->rest_functions,"manual_webhook_receiver"),
            'permission_callback' => array($this, 'manual_permission_callback'),
        ));
    }

    public function rest_courierkaro_webhook(){
        register_rest_route( $this->rest_route_courierkaro . '/' . $this->version , 'webhook_receiver', array(
            'methods' => 'POST',
            'callback' => array($this->rest_functions,"courierkaro_webhook_receiver"),
            'permission_callback' => array($this, 'courierkaro_permission_callback'),
        ));
    }

    public function rest_shipway_webhook(){
        register_rest_route( $this->rest_route_shipway . '/' . $this->version , 'webhook_receiver', array(
            'methods' => 'POST',
            'callback' => array($this->rest_functions,"shipway_webhook_receiver"),
            'permission_callback' => array($this, 'shipway_permission_callback'),
        ));
    }






    public static function get_webhook_secret() {
        $secret = get_option( 'bt_sst_webhook_secret' );
        if ( empty( $secret ) ) {
            $secret = wp_generate_password( 32, false, false );
            update_option( 'bt_sst_webhook_secret', $secret );
        }
        return $secret;
    }

    public static function get_provider_webhook_secret( $provider ) {
        $provider_options = array(
            'delhivery'      => 'bt_sst_delhivery_webhook_secretkey',
            'nimbuspost'     => 'bt_sst_nimbuspost_webhook_secretkey',
            'nimbuspost_new' => 'bt_sst_nimbuspost_webhook_secretkey',
            'xpressbees'     => 'bt_sst_xpressbees_webhook_secretkey',
            'manual'         => 'bt_sst_manual_webhook_secretkey',
            'ship24'         => 'bt_sst_ship24_webhook_secretkey',
            'proship'        => 'bt_sst_proship_webhook_secretkey',
            'shipway'        => 'bt_sst_shipway_webhook_secretkey',
            'shipmozo'       => 'bt_sst_shipmozo_webhook_secretkey',
            'courierkaro'    => 'bt_sst_courier_karo_webhook_secretkey',
            'ekart'          => 'bt_sst_ekart_webhook_secretkey',
            'shiprocket'     => 'bt_sst_shiprocket_webhook_secretkey',
        );

        if ( isset( $provider_options[ $provider ] ) ) {
            $opt_key = $provider_options[ $provider ];
            $opt_val = '';
            if ( function_exists( 'carbon_get_theme_option' ) ) {
                $opt_val = carbon_get_theme_option( $opt_key );
            }
            if ( empty( $opt_val ) ) {
                $opt_val = get_option( $opt_key );
            }
            if ( empty( $opt_val ) ) {
                $opt_val = get_option( '_' . $opt_key );
            }
            if ( ! empty( $opt_val ) ) {
                return (string) $opt_val;
            }
        }

        return self::get_webhook_secret();
    }

    public function validate_webhook_permission( $request, $provider = '' ) {
        if ( ! empty( $provider ) && $provider !== 'apex' && $provider !== 'shyplite' ) {
            $enabled_shipping_providers = carbon_get_theme_option( 'bt_sst_enabled_shipping_providers' );
            if ( ! is_array( $enabled_shipping_providers ) || ! in_array( $provider, $enabled_shipping_providers, true ) ) {
                return new WP_Error(
                    'rest_forbidden',
                    sprintf( __( 'Shipping provider "%s" is not enabled.', 'bt-sync-shipment-tracking' ), $provider ),
                    array( 'status' => 403 )
                );
            }
        }

        $incoming_token = '';

        if ( $request instanceof WP_REST_Request ) {
            $incoming_token = $request->get_param( 'secret_token' );
            if ( empty( $incoming_token ) ) {
                $incoming_token = $request->get_header( 'x-api-key' ); // shiprocket, Xpressbees
            }
            if ( empty( $incoming_token ) ) {
                $incoming_token = $request->get_header( 'x-nimbuspost-signature' ); //nimbuspost
            }
            if ( empty( $incoming_token ) ) {
                $incoming_token = $request->get_header( 'private-key' ); // shipmozo
            }
            if ( empty( $incoming_token ) ) {
                $incoming_token = $request->get_header( 'authorization' ); //ekartozo
            }
        }

        if ( empty( $incoming_token ) && isset( $_GET['secret_token'] ) ) {
            $incoming_token = sanitize_text_field( wp_unslash( $_GET['secret_token'] ) );
        }

        $incoming_token = sanitize_text_field( (string) $incoming_token );

        $valid_tokens = array();

        if ( ! empty( $provider ) ) {
            $provider_options = array(
                'delhivery'      => array( 'bt_sst_delhivery_webhook_secretkey' ),
                'nimbuspost'     => array( 'bt_sst_nimbuspost_webhook_secretkey' ),
                'nimbuspost_new' => array( 'bt_sst_nimbuspost_webhook_secretkey' ),
                'xpressbees'     => array( 'bt_sst_xpressbees_webhook_secretkey' ),
                'manual'         => array( 'bt_sst_manual_webhook_secretkey' ),
                'ship24'         => array( 'bt_sst_ship24_webhook_secretkey' ),
                'proship'        => array( 'bt_sst_proship_webhook_secretkey' ),
                'shipway'        => array( 'bt_sst_shipway_webhook_secretkey' ),
                'shipmozo'       => array( 'bt_sst_shipmozo_webhook_secretkey' ),
                'courierkaro'    => array( 'bt_sst_courier_karo_webhook_secretkey' ),
                'ekart'          => array( 'bt_sst_ekart_webhook_secretkey' ),
                'shiprocket'     => array( 'bt_sst_shiprocket_webhook_secretkey' ),
            );

            if ( isset( $provider_options[ $provider ] ) ) {
                foreach ( $provider_options[ $provider ] as $opt_key ) {
                    $opt_val = '';
                    if ( function_exists( 'carbon_get_theme_option' ) ) {
                        $opt_val = carbon_get_theme_option( $opt_key );
                    }
                    if ( empty( $opt_val ) ) {
                        $opt_val = get_option( $opt_key );
                    }
                    if ( empty( $opt_val ) ) {
                        $opt_val = get_option( '_' . $opt_key );
                    }
                    if ( ! empty( $opt_val ) ) {
                        $valid_tokens[] = (string) $opt_val;
                    }
                }
            }

            $provider_secret = self::get_provider_webhook_secret( $provider );
            if ( ! empty( $provider_secret ) && ! in_array( (string) $provider_secret, $valid_tokens, true ) ) {
                $valid_tokens[] = (string) $provider_secret;
            }
        }

        $global_secret = self::get_webhook_secret();
        if ( ! empty( $global_secret ) && ! in_array( (string) $global_secret, $valid_tokens, true ) ) {
            $valid_tokens[] = (string) $global_secret;
        }

        $valid_tokens = apply_filters( 'bt_sst_webhook_valid_tokens', $valid_tokens, $provider, $request );

        if ( ! empty( $incoming_token ) ) {
            foreach ( $valid_tokens as $expected ) {
                if ( ! empty( $expected ) && hash_equals( (string) $expected, $incoming_token ) ) {
                    return true;
                }
            }
        }

        return new WP_Error(
            'rest_forbidden',
            __( 'Webhook authentication failed: invalid or missing security token.', 'bt-sync-shipment-tracking' ),
            array( 'status' => 403 )
        );
    }

    public function delhivery_permission_callback( $request ) {
        return $this->validate_webhook_permission( $request, 'delhivery' );
    }
    public function ekart_permission_callback( $request ) {
        return $this->validate_webhook_permission( $request, 'ekart' );
    }
    public function shiprocket_permission_callback( $request ) {
        return $this->validate_webhook_permission( $request, 'shiprocket' );
    }
    public function shipmozo_permission_callback( $request ) {
        return $this->validate_webhook_permission( $request, 'shipmozo' );
    }
    public function nimbuspost_permission_callback( $request ) {
        return $this->validate_webhook_permission( $request, 'nimbuspost' );
    }
    public function nimbuspost_new_permission_callback( $request ) {
        return $this->validate_webhook_permission( $request, 'nimbuspost_new' );
    }
    public function xpressbees_permission_callback( $request ) {
        return $this->validate_webhook_permission( $request, 'xpressbees' );
    }
    public function ship24_permission_callback( $request ) {
        return $this->validate_webhook_permission( $request, 'ship24' );
    }
    public function manual_permission_callback( $request ) {
        return $this->validate_webhook_permission( $request, 'manual' );
    }
    public function proship_permission_callback( $request ) {
        return $this->validate_webhook_permission( $request, 'proship' );
    }
    public function courierkaro_permission_callback( $request ) {
        return $this->validate_webhook_permission( $request, 'courierkaro' );
    }
    public function shipway_permission_callback( $request ) {
        return $this->validate_webhook_permission( $request, 'shipway' );
    }
    public function apex_permission_callback( $request ) {
        if ( current_user_can( 'manage_woocommerce' ) ) {
            return true;
        }
        return $this->validate_webhook_permission( $request, 'apex' );
    }
    public function shyplite_permission_callback( $request ) {
        if ( current_user_can( 'manage_woocommerce' ) ) {
            return true;
        }
        return $this->validate_webhook_permission( $request, 'shyplite' );
    }
}
