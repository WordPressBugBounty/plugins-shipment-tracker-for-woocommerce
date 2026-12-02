(function ($) {
	"use strict";

	$(document).ready(function () {
		setTimeout(() => {
			// $(document).on('carbonFields.apiLoaded', function(e, api) {
			//alert("ok");
			if ($('.cf-field__body .cf-set__list:first').find('li input[type="checkbox"]:checked').length < 1) {
				$("#form-wizard-modal").addClass("is-active");
				// $(".close-modal-btn").hide();
			}
			// });
		}, 3000);

		setTimeout(() => {
			var previewImage = jQuery('#template-preview-img');
			var imageFilenames = {
				'classic': 'admin/images/classic-template.jpg', // Escaped backslashes
				'realistic': 'admin/images/realistic-template.jpg', // Escaped backslashes
				'prime_x': 'admin/images/prime-x-template.jpg' // Escaped backslashes
			};
			var selectedValue = $('select[name="carbon_fields_compact_input[_bt_sst_pincode_box_template]"]').val();
			if (imageFilenames[selectedValue]) {
				var previewImage_basepath = jQuery('#bt_sst_template_preview_img').val();
				previewImage.attr('src', previewImage_basepath + imageFilenames[selectedValue]);
				previewImage.show();
			} else {
				previewImage.hide();
			}
			jQuery(document).on('change', 'select[name="carbon_fields_compact_input[_bt_sst_pincode_box_template]"]', function () {
				var previewImage_basepath = jQuery('#bt_sst_template_preview_img').val();
				var selectedValue = jQuery(this).val();
				// var previewImage = jQuery('#template-preview-img');
				if (imageFilenames[selectedValue]) {
					previewImage.attr('src', previewImage_basepath + imageFilenames[selectedValue]);
					previewImage.show();
				} else {
					previewImage.hide();
				}
			});
		}, 3000);
		setTimeout(() => {
			var previewImage = jQuery('#tracking-template-preview-img');
			var imageFilenames = {
				'classic': 'admin/images/classic-tracking-template.png', // Escaped backslashes
				'trackingmaster': 'admin/images/trackingmaster-template.png' // Escaped backslashes
			};
			var selectedValue = $('select[name="carbon_fields_compact_input[_bt_sst_tracking_page_template]"]').val();
			if (imageFilenames[selectedValue]) {
				var previewImage_basepath = jQuery('#bt_sst_tracking_page_template_preview_img').val();
				previewImage.attr('src', previewImage_basepath + imageFilenames[selectedValue]);
				jQuery('#tracking_page_template_preview_img_href').attr('href', previewImage_basepath + imageFilenames[selectedValue]);
				previewImage.show();
			} else {
				previewImage.hide();
			}
			jQuery(document).on('change', 'select[name="carbon_fields_compact_input[_bt_sst_tracking_page_template]"]', function () {
				var previewImage_basepath = jQuery('#bt_sst_tracking_page_template_preview_img').val();
				var selectedValue = jQuery(this).val();
				// var previewImage = jQuery('#template-preview-img');
				if (imageFilenames[selectedValue]) {
					previewImage.attr('src', previewImage_basepath + imageFilenames[selectedValue]);
					jQuery('#tracking_page_template_preview_img_href').attr('href', previewImage_basepath + imageFilenames[selectedValue]);
					previewImage.show();
				} else {
					previewImage.hide();
				}
			});
		}, 3000);















		setTimeout(() => {
			var templatePreviewImage = jQuery('#tracking-template-preview-img-2');
			var templateImagePaths = {
				'classic_template': 'admin/images/tmp-2.png',
				'prime_template': 'admin/images/tmp-1.png'
			};
			var selectedTemplate = $('select[name="carbon_fields_compact_input[_bt_sst_selected_tracking_template]"]').val();
			
			if (templateImagePaths[selectedTemplate]) {
				var templateBasePath = jQuery('#bt_sst_tracking_page_template_preview_img_2').val();
				templatePreviewImage.attr('src', templateBasePath + templateImagePaths[selectedTemplate]);
				jQuery('#tracking_page_template_preview_img_href_2').attr('href', templateBasePath + templateImagePaths[selectedTemplate]);
				templatePreviewImage.show();
			} else {
				templatePreviewImage.hide();
			}
		
			jQuery(document).on('change', 'select[name="carbon_fields_compact_input[_bt_sst_selected_tracking_template]"]', function () {
				var templateBasePath = jQuery('#bt_sst_tracking_page_template_preview_img_2').val();
				var selectedTemplate = jQuery(this).val();
		
				if (templateImagePaths[selectedTemplate]) {
					templatePreviewImage.attr('src', templateBasePath + templateImagePaths[selectedTemplate]);
					jQuery('#tracking_page_template_preview_img_href_2').attr('href', templateBasePath + templateImagePaths[selectedTemplate]);
					templatePreviewImage.show();
				} else {
					templatePreviewImage.hide();
				}
			});
		}, 3000);
		


















		setTimeout(() => {
			var company_name = localStorage.getItem('triggerCompanyTab');
			if (company_name === 'delhivery') {
				jQuery(".cf-container__tabs-list li").each(function () {
					if (jQuery(this).text().trim() === "Delhivery") {
						jQuery(this).find('button').trigger('click');
					}
				});
			} else if (company_name === 'nimbuspost') {
				jQuery(".cf-container__tabs-list li").each(function () {
					if (jQuery(this).text().trim() === "Nimbuspost (NEW) (Premium Only)") {
						jQuery(this).find('button').trigger('click');
					}
				});
			} else if (company_name === 'shipmozo') {
				jQuery(".cf-container__tabs-list li").each(function () {
					if (jQuery(this).text().trim() === "Shipmozo (Premium Only)") {
						jQuery(this).find('button').trigger('click');
					}
				});
			} else if (company_name === 'shiprocket') {
				jQuery(".cf-container__tabs-list li").each(function () {
					if (jQuery(this).text().trim() === "Shiprocket") {
						jQuery(this).find('button').trigger('click');
					}
				});
			} else if (company_name === 'xpressbees') {
				jQuery(".cf-container__tabs-list li").each(function () {
					if (jQuery(this).text().trim() === "Xpressbees") {
						jQuery(this).find('button').trigger('click');
					}
				});
			} else if (company_name === 'manual') {
				jQuery(".cf-container__tabs-list li").each(function () {
					if (jQuery(this).text().trim() === "Custom Shipping") {
						jQuery(this).find('button').trigger('click');
					}
				});
			} else if (company_name === 'ship24') {
				jQuery(".cf-container__tabs-list li").each(function () {
					if (jQuery(this).text().trim() === "Ship24") {
						jQuery(this).find('button').trigger('click');
					}
				});
			} else if (company_name === 'shipway') {
				jQuery(".cf-container__tabs-list li").each(function () {
					if (jQuery(this).text().trim() === "Shipway") {
						jQuery(this).find('button').trigger('click');
					}
				});
			}
			localStorage.removeItem('triggerCompanyTab');
		}, 3000);

		jQuery(document).on('change', 'input[name="carbon_fields_compact_input[_bt_sst_message_text_template]"]', function () {
			var selectedValue = $(this).val();
			let timeline_img_url = bt_sync_shipment_track_data.plugin_public_url + 'images/shipping-timeline.png';
			const replacements = {
				'#min_date#': 'Oct 08, 2024',
				'#max_date#': 'Oct 08, 2024',
				'#pincode#': '850011',
				'#city#': 'Mumbai',
				'#min_date_charges#': '50',
				'#max_date_charges#': '80',
				'#cutoff_time#': 'If ordered within 10 hrs 52 mins',
				'#edit#': '<a href="#">Change</a>',
				'#shipping_timeline#': '<img style="width: 350px;" src="'+timeline_img_url+'"/>'
			};
			for (const [key, value] of Object.entries(replacements)) {
				const regex = new RegExp(key, 'g');
				selectedValue = selectedValue.replace(regex, value);
			}
			jQuery("#bt_sst_pin_and_date_show_preiview").html(selectedValue);
			jQuery("#bt_sst_pin_and_date_show_preiview").css("display", "block");
		});

		jQuery(document).on('change', '#bt_sst_pin_and_date_preview', function () {
			jQuery("input[name='carbon_fields_compact_input[_bt_sst_message_text_template]']").val(jQuery(this).val());
			jQuery("input[name='carbon_fields_compact_input[_bt_sst_message_text_template]']").trigger('change');
		});



		jQuery('#bt_sst_sync_now_awb').click(function () {
			jQuery('#bt_sst_awbPopup').show();
			$(this).html("Loading...");
			var order_id = $(this).attr("data-order-id");
			save_tracking_data(order_id, this, "ship24");
		});




		$(document).on('click', '#api_test_connection_btn', function (e) {
			e.preventDefault();
			$(this).addClass('is-loading');
			api_test_connection();
		});

		$(document).on('click', '#api_test_connection_btn_delh', function (e) {
			e.preventDefault();
			$(this).addClass('is-loading');
			api_test_connection_delh();
		});
		$(document).on('click', '#api_test_connection_btn_fship', function (e) {
			e.preventDefault();
			$(this).addClass('is-loading');
			api_test_connection_fship();
		});
		$(document).on('click', '#api_test_connection_btn_proship', function (e) {
			e.preventDefault();
			$(this).addClass('is-loading');
			api_test_connection_proship();
		});
		$(document).on('click', '#api_test_connection_btn_ekart', function (e) {
			e.preventDefault();
			$(this).addClass('is-loading');
			api_test_connection_ekart();
		});
		$(document).on('click', '#api_test_connection_btn_ship24', function (e) {
			e.preventDefault();
			$(this).addClass('is-loading');
			api_test_connection_ship24();
		});
		$(document).on('click', '#api_test_connection_btn_ithink', function (e) {
			e.preventDefault();
			// alert("Please save the settings first, then test the connection.");
			$(this).addClass('is-loading');
			api_test_connection_ithink();
		});
		$(document).on('click', '#api_test_connection_btn_shipway', function (e) {
			e.preventDefault();
			$(this).addClass('is-loading');
			api_test_connection_shipway();
		});

		$(document).on('click', '#btn-bt-sync-now-shyplite', function (e) {
			e.preventDefault();
			if (!confirm("Are you sure?")) return;
			$("#btn-bt-sync-now-shyplite").text("processing...");
			$("#btn-bt-sync-now-shyplite").prop("disabled", true);
			jQuery.ajax({
				type: "post",
				dataType: "json",
				url: "/wp-admin/admin-ajax.php",
				data: { action: "sync_now_shyplite" },
				success: function (response) {
					if (response.status == true) {
						alert(
							"Tracking of " +
							response.orders_count +
							" Orders Synced from Shyplite."
						);
					} else {
						alert("An error happened, please try again.");
					}
				},
				complete: function () {
					$("#btn-bt-sync-now-shyplite").text("Sync Now");
					$("#btn-bt-sync-now-shyplite").prop("disabled", false);
				},
			});
		});
		

		$(document).on('click', '.bt_sync_order_tracking', function (e) {
			e.preventDefault();
			var id = $(this).attr("data-order-id");
			$(this).html("just a moment...");
			$(this).addClass('is-loading');
			api_sync_order_status(this, id);
		});

		$('#hide_this_for_30_days ').click(function (e) {
			e.preventDefault();
			$('#bt-sst-premium-notice').css("display", "none");
			hide_bt_sst_premium_notice();
		});
		var free_msg = "<div>Shipment Tracking - (Free Version) <a href='https://shipment-tracker-for-woocommerce.bitss.tech/' target='_blank'>Upgrade now</a></div></div>";
		$(".shipment-tracking_page_crb_carbon_fields_container_shipment_tracking #wpbody-content .carbon-theme-options>h2").html(free_msg);

		const type = getUrlVars()["t"];
		if(type){
		const typeToButtonMap = {
		  tracking: "Tracking Widget",
		  etd: "Product Page",
		  manual: "Custom Shipping",
		  delhivery: "Delhivery",
		  nimbuspost_new: "Nimbuspost (NEW)",
		  shipmozo: "Shipmozo (Premium Only)",
		  shiprocket: "Shiprocket",
		  fship: "Fship",
		  xpressbees: 'Xpressbees',
		  nimbuspost: 'Nimbuspost (OLD)',
		  checkout: 'Checkout Page',
		  ekart: 'Ekart',
		  shipway: 'Shipway',
		};
		
		const buttonText = typeToButtonMap[type];
		if (buttonText) {
			setTimeout(() => {
				 $(`button:contains("${buttonText}")`).trigger('click');
			}, 500);
		 
		}
	}


		
		$(document).on('click', '.show_st_popup', function (e) {
			e.preventDefault();
			$(this).html("Loading...");
			var order_id = $(this).attr("data-order-id");
			save_tracking_data(order_id, this, '');
		});
		$(document).on('click', '.bt_sst_copy_link', function (e) {
			$(this).html('');
			e.preventDefault();
			var value = $(this).closest("p");
			copy_text(value);
		});
		$(document).on('click', '#bt_sst_select_track_page', function (e) {
			e.preventDefault();
			$(this).html("Creating a page...");
			create_add_tracking_page();
		});
		$(document).on('click', '#api_tc_m_close_btn', function (e) {
			$('#api_test_connection_modal').removeClass('is-active');
			$('#get_sms_trial_test_connection_modal').removeClass('is-active');
			$('#get_whatsapp_trial_test_connection_modal').removeClass('is-active');

		});
		$(document).on('click', '#api_tc_m_close_btn_delh', function (e) {
			$('#api_test_connection_modal_delh').removeClass('is-active');
		});
		$(document).on('click', '#api_tc_m_close_btn_ithink', function (e) {
			$('#api_test_connection_modal_ithink').removeClass('is-active');
			$('#api_test_connection_modal_ithink').css('display', 'none');
		});
		$(document).on('click', '#api_tc_m_close_btn_ship24', function (e) {
			$('#api_test_connection_modal_ship24').removeClass('is-active');
			$('#api_test_connection_modal_ship24').css('display', 'none');

		});
		$(document).on('click', '#api_tc_m_close_btn_shipway', function (e) {
			$('#api_test_connection_modal_shipway').removeClass('is-active');
			$('#api_test_connection_modal_shipway').css('display', 'none');
		});
		$(document).on('click', '#api_tc_m_close_btn_proship', function (e) {
			$('#api_test_connection_modal_proship').removeClass('is-active');
		});
		$(document).on('click', '#api_shipmozo_tc_m_close_btn', function (e) {
			$('#api_shipmozo_test_connection_modal').removeClass('is-active');
		});
		$(document).on('click', '#api_nimbuspost_tc_m_close_btn', function (e) {
			$('#api_nimbuspost_test_connection_modal').removeClass('is-active');
		});
		$(document).on('click', '#buy_credit_tc_m_close_btn', function (e) {
			$('#buy_credit_test_connection_modal').removeClass('is-active');
		});
		$(document).on('click', '#register_get_api_key_tc_m_close_btn', function (e) {
			$('#register_get_api_key_test_connection_modal').removeClass('is-active');
		});
		$(document).on('click', '#get_sms_trial_tc_m_close_btn', function (e) {
			$('#get_sms_trial_test_connection_modal').removeClass('is-active');
		});
		$(document).on('click', '#get_whatsapp_trial_tc_m_close_btn', function (e) {
			$('#get_whatsapp_trial_test_connection_modal').removeClass('is-active');
		});

		const $modal = $("#form-wizard-modal");
		const $openModalBtn = $("#open-modal");
		const $closeModalBtns = $(".close-modal-btn");

		$openModalBtn.on("click", function () {
			$modal.addClass("is-active");
		});

		$closeModalBtns.on("click", function () {
			$modal.removeClass("is-active");
		});

		const $steps = $(".wizard-step");
		const $progressSteps = $(".progress-step");
		const $progressBarFill = $("#progress-bar-fill");
		let currentStep = 0;

		const $prevBtn = $("#prev-step");
		const $nextBtn = $("#next-step");
		const $final_button = $("#final_button");
		$final_button.hide();
		function updateProgressBar(step) {
			const progress = (step / ($steps.length - 1)) * 100;
			$progressBarFill.css("width", progress + "%");
			$progressSteps.each(function (index) {
				$(this).toggleClass("active", index <= step);
			});
		}

		function showStep(step) {
			$steps.each(function (index) {
				$(this).toggleClass("active", index === step);
			});
			$prevBtn.toggle(step > 0);

			if (step === $steps.length - 1) {
				$nextBtn.text("Finish & Save");
			} else {
				if (step == 0) {
					$nextBtn.text("Get Started ⟿");
				} else {
					$nextBtn.text("Next");
				}

			}

			updateProgressBar(step);
		}
		var shipping_company = "";
		$nextBtn.on("click", function () {
			shipping_company = $('input[name="shipping_company"]:checked').val();
			$('.bt_sst_shipping_company_details').hide();
			$('.bt_sst_shipping_company_details.' + shipping_company).show();
			if (currentStep < $steps.length - 1) {
				currentStep++;
				showStep(currentStep);
			} else {
				const formData = {
					shipping_company: $('input[name="shipping_company"]:checked').val(),
					create_tracking_page: $('input[name="stw_wizard_create_tracking_page"]:checked').val(),
					enable_location_map: $('#stw_wizard_enable_location_map').is(':checked'),
					enable_rating_bar: $('#stw_wizard_enable_rating_bar').is(':checked'),
					etd_checker: $('input[name="stw_wizard_etd_checker"]:checked').val(),
					dynamic_shipping_methods: $('input[name="stw_wizard_dsm_checker"]:checked').val(),
					shipping_manual_or_s24: $('input[name="custom_shipping_mode"]:checked').val(),
				};
				var wizardNonce = $('#form-wizard input[name="stw_wizard_nonce"]').val() || (typeof bt_sync_shipment_track_data !== 'undefined' && bt_sync_shipment_track_data.stw_wizard_nonce ? bt_sync_shipment_track_data.stw_wizard_nonce : '');
				$.post(bt_sync_shipment_track_data.ajax_url, {
					action: "handle_stw_wizard_form_data_save",
					security: wizardNonce,
					data: formData,
				})
					.done(function (data) {
						$nextBtn.hide();
						$prevBtn.hide();
						$final_button.show();
						$(".progress-container").html('🎉 Congratulations! You\'re All Set Up! 🎉');
						$(".wizard-step.last-step .pre-complete-page").hide();
						$(".wizard-step.last-step .post-complete-page").show();
						$final_button.text('Go to ' + data['shipping_company'] + ' settings');


						if (data['create_tracking_page'] == 'yes') {
							var pop_up_html = 'Your brand new tracking page is ready. <a target="_blank" href="' + data["tracking_page_url"] + '">Click here view your tracking page.</a>';
							$("#created-tracking-page").html(pop_up_html);
							$("#created-tracking-page").show();
						}


						localStorage.setItem('triggerCompanyTab', data['shipping_company']);

					})
					.fail(function (jqXHR, textStatus, errorThrown) {
						alert("Error: ");
					});

			}
		});

		$prevBtn.on("click", function () {
			if (currentStep > 0) {
				currentStep--;
				showStep(currentStep);
			}
		});
		$final_button.on("click", function () {
			window.location.reload();
		});

		showStep(currentStep);

		jQuery(document).on('click', '#bt_sst_fetch_pichup_locations', function () {
			$(this).attr("disabled", true);
			$.post(
				bt_sync_shipment_track_data.ajax_url,
				{ action: 'bt_sst_get_users_list', task: 'get_pick_up_location' },
				function (res) {
					console.log(res);
					if (res) {
						$(this).attr("disabled", false);
						// Insert response HTML into modal content
						$("#pickupLocationContent").html(res.html_pick_lo);
						// Show modal
						$("#pickupLocationModal").addClass("is-active");
					}
				}
			);
		});

		jQuery(document).on('click', '#bt_sst_fetch_ekart_pichup_locations', function () {
			$(this).attr("disabled", true);
			$.post(
				bt_sync_shipment_track_data.ajax_url,
				{ action: 'bt_sst_get_users_list', task: 'get_ekart_pick_up_location' },
				function (res) {
					console.log(res);
					if (res) {
						$(this).attr("disabled", false);
						// Insert response HTML into modal content
						$("#pickupLocationContent").html(res.html_pick_lo);
						// Show modal
						$("#pickupLocationModal").addClass("is-active");
					}
				}
			);
		});

		// Listen for changes on the pickup location dropdown
		jQuery(document).on('change', '#bt_sst_vendor_pickup_location', function () {
			// Get the selected value
			let selectedValue = $(this).val();
			console.log("Selected Pickup Location:", selectedValue);

			// Set the selected value to the hidden input field
			jQuery('input[name="carbon_fields_compact_input[_bt_sst_shiprocket_pickup_location]"]').val(selectedValue);
		});

		jQuery(document).on('click', '#bt_sst_save_pickuplocation', function () {
			$(this).attr("disabled", true);
			// let pickupLocationValue = jQuery("#bt_sst_vendor_pickup_location").val();
			// console.log(pickupLocationValue);
			// jQuery('input[name="carbon_fields_compact_input[_bt_sst_shiprocket_pickup_location]"]').val(pickupLocationValue);
			// setTimeout(function() {
			$('#bt_sst_save_pickuplocation').closest('form').submit();
			// }, 2000);
		});


		// Close modal on close button click or background click
		jQuery(document).on('click', '#closeModal, .modal-background', function () {
			$("#pickupLocationModal").removeClass("is-active");
		});

		// Show the popup when the button is clicked
		// $('.bt_sst_button').on('click', function () {
		// 	$('.bt_sst_popup').show();
		// 	$('.bt_sst_overlay').show();
		// 	if ($("#bt_sst_select_vendor #bt_sst_select").length < 1) {
		// 		$.post(
		// 			bt_sync_shipment_track_data.ajax_url,
		// 			{ action: 'bt_sst_get_users_list' },
		// 			function (res) {
		// 				console.log(res);
		// 				if (res) {
		// 					$("#bt_sst_select_vendor").html(res.html);
		// 					$(".bt_sst_vendor_pickup_location_container").html(res.html_pick_lo);
		// 				}
		// 			}
		// 		);
		// 	}
		// });

		$('#bt_sst_set_vendor_submit').on('click', function () {
			var vendor_user_id = $("#bt_sst_select").val();
			var vendor_pickup_location = $("#bt_sst_vendor_pickup_location").val();
			$(this).attr("disabled", true);
			$.post(
				bt_sync_shipment_track_data.ajax_url,
				{ action: 'bt_sst_set_users_list', vendor_user_id: vendor_user_id, vendor_pickup_location: vendor_pickup_location },
				function (res) {
					$("#bt_sst_set_vendor_submit").attr("disabled", false);
					if (res) {
						$('.bt_sst_popup').hide();
						$('.bt_sst_overlay').hide();
						alert(res);
					}
				}
			);
		});

		$(document).on('change', '#bt_sst_select', function () {
			var vendor_user_id = $(this).val();
			$("#bt_sst_vendor_pickup_location").attr("disabled", true);
			if (vendor_user_id) {
				$.post(
					bt_sync_shipment_track_data.ajax_url,
					{ action: 'bt_sst_check_users_list', vendor_user_id: vendor_user_id },
					function (res) {
						$("#bt_sst_vendor_pickup_location").attr("disabled", false);
						if (res) {
							$("#bt_sst_vendor_pickup_location").val(res);
						} else {
							$("#bt_sst_vendor_pickup_location").val('');
						}
					}
				);
			}
		});

		// Close the popup when the close button is clicked
		$('.bt_sst_close').on('click', function () {
			$('.bt_sst_popup').hide();
			$('.bt_sst_overlay').hide();
		});

		// Form submission and validation
		$('.bt_sst_form').on('submit', function (event) {
			event.preventDefault();
			const idValue = $('#bt_sst_id').val();
			const classValue = $('#bt_sst_class').val();

			// Check if the ID and Class Name start with bt_sst_
			if (!idValue.startsWith('bt_sst_') || !classValue.startsWith('bt_sst_')) {
				alert('ID and Class Name must start with bt_sst_');
				return;
			}

			alert('Form submitted successfully!\nID: ' + idValue + '\nClass Name: ' + classValue);
			$('.bt_sst_popup').hide();
			$('.bt_sst_overlay').hide();
		});
		
		jQuery(document).on("change", "input[name='carbon_fields_compact_input[_bt_sst_enable_orde_status_mapping]']", function () {
			// alert(jQuery(this).val());
			if(jQuery(this).val()){
				bindEvents();
				
			}
		});
		setTimeout(bindEvents, 3000);
	
		function bindEvents() {
				jQuery("button.bt_sst_add_order_status").off("click");
				// jQuery(document).on("click", "#bt_sst_add_order_status", function () {
				jQuery('.cf-container__fields').on('click','button.bt_sst_add_order_status', function () {
					jQuery('.bt_sst_mapping_pop_up_submit').attr('data-shipping-status-btn', $(this).attr('data-shipping_key'));
					jQuery('.bt_sst_mapping_pop_up_submit').attr('data-shipping-status-value-btn', $(this).attr('data-shipping_status'));
					jQuery('#bt_sst_mapping_pop_up_status_name').val($(this).attr('data-shipping_status'));
					jQuery('#bt_sst_mapping_pop_up_status_slug').val($(this).attr('data-shipping_key'));
					jQuery('#bt_sst_mapping_pop_up_overlay').css('display', 'flex');
				});
				
				jQuery("#bt_sst_mapping_pop_up_close_btn").off("click");
				jQuery("#bt_sst_mapping_pop_up_close_btn").on("click", function () {
				// jQuery('#bt_sst_mapping_pop_up_close_btn').on('click', function () {
					jQuery('#bt_sst_mapping_pop_up_overlay').css('display', 'none');
				});

				jQuery(".bt_sst_mapping_pop_up_submit").off("click");
				jQuery('.bt_sst_mapping_pop_up_submit').on('click', function () {
					var title = jQuery('#bt_sst_mapping_pop_up_status_name').val();
					var slug = jQuery('#bt_sst_mapping_pop_up_status_slug').val();
					var shipping_status = jQuery(this).attr('data-shipping-status-btn');
					if (!title || !slug) {
						alert("Please fill all Inputs");
						return;
					}
					jQuery('.bt_sst_mapping_pop_up_submit').prop('disabled', true).text('Saving...');
					slug = createSlug(slug);
					let new_order_status_data = {
						title: title,
						slug: slug,
						shipping_status:shipping_status
					};
					// Submit via AJAX
					jQuery.ajax({
						url: bt_sync_shipment_track_data.ajax_url,
						type: 'POST',
						data: {
							action: 'bt_sst_save_new_order_status',
							security: (typeof bt_sync_shipment_track_data !== 'undefined' && bt_sync_shipment_track_data.settings_nonce ? bt_sync_shipment_track_data.settings_nonce : jQuery('#bt_sst_status_mapping_nonce').val()),
							data: new_order_status_data,
						},
						success: function (response) {
							jQuery('.bt_sst_mapping_pop_up_submit').prop('disabled', true).text('Reloading, please wait...');
							if (response.success) {
								alert('Status saved successfully!');
								window.location.reload();
								// jQuery('#bt_sst_mapping_pop_up_overlay').css('display', 'none');
							} else {
								jQuery('.bt_sst_mapping_pop_up_submit').prop('disabled', false).text('Save');
								alert('Error: ' + response);
							}
						},
						error: function (xhr, status, error) {
							jQuery('.bt_sst_mapping_pop_up_submit').prop('disabled', false).text('Save');
							alert('Request failed: ' + error);
						}
					});
				});

			
			
			
		}
		jQuery('.cf-container__fields').on('click','button.bt_sst_remove_order_status', function () {
			var confirmation = confirm('Are you sure you want to delete this status?');
			if (!confirmation) {
				return;
			}
			var shipping_key = jQuery(this).attr('data-shipping_key');

			jQuery('.bt_sst_status_mapping_table').addClass('disabled');

			jQuery.ajax({
				url: bt_sync_shipment_track_data.ajax_url,
				type: 'POST',
				data: {
					action: 'bt_sst_remove_status_mapping',
					security: (typeof bt_sync_shipment_track_data !== 'undefined' && bt_sync_shipment_track_data.settings_nonce ? bt_sync_shipment_track_data.settings_nonce : jQuery('#bt_sst_status_mapping_nonce').val()),
					shipping_key: shipping_key,
				},
				success: function (response) {
					if (response.success) {
						alert('Status remove successfully!');
						window.location.reload();
					} else {
						alert('Failed to update status mapping: ' + response.data.message);
					}
				},
				error: function () {
					alert('An error occurred while processing the request.');
					jQuery('.bt_sst_status_mapping_table').removeClass('disabled');
				},
			});
		});
		jQuery(document).on("change", ".bt_sst_status_mapping_select", function () {

			jQuery('.bt_sst_status_mapping_table').addClass('disabled');
			// jQuery('.bt_sst_status_mapping_select').on('change', function () {
				var shippingValue = jQuery(this).val();
				var shippingKey = jQuery(this).attr('data-shipping-key');
				var shippingData = {
					shippingValue:shippingValue,
					shippingKey:shippingKey,
				};
				jQuery.ajax({
					url: bt_sync_shipment_track_data.ajax_url,
					type: 'POST',
					data: {
						action: 'bt_sst_update_status_mapping',
						security: (typeof bt_sync_shipment_track_data !== 'undefined' && bt_sync_shipment_track_data.settings_nonce ? bt_sync_shipment_track_data.settings_nonce : jQuery('#bt_sst_status_mapping_nonce').val()),
						shipping_data: shippingData,
					},
					success: function (response) {
						if (response.success) {
							alert('Status mapping updated successfully!');
							jQuery('.bt_sst_status_mapping_table').removeClass('disabled');
							// window.location.reload();
						} else {
							alert('Failed to update status mapping: ' + response.data.message);
						}
					},
					error: function () {
						alert('An error occurred while processing the request.');
						jQuery('.bt_sst_status_mapping_table').removeClass('disabled');
					},
				});
			});
		function createSlug(text) {
			return text
				.toString() // Ensure the input is a string
				.toLowerCase() // Convert to lowercase
				.trim() // Remove leading/trailing spaces
				.replace(/[\s_]+/g, '-') // Replace spaces and underscores with hyphens
				.replace(/[^\w\-]+/g, '') // Remove non-word characters except hyphens
				.replace(/\-\-+/g, '-'); // Replace multiple hyphens with a single hyphen
		}

		jQuery('#theme-options-form').attr('novalidate','novalidate');
	});

	function copy_text(element) {
		var $temp = $("<input>");
		$("body").append($temp);
		$temp.val($(element).text().trim()).select();
		document.execCommand("copy");
		$temp.remove();
		$('.bt_sst_copy_link').html(' Copied');
	}

	jQuery(document).on("click", "#bt_sst_add_coriures", function () {
		jQuery("#bt_sst_manual_courier_popup").css('display', 'flex');
		jQuery("#bt_sst_manual_courier_popup").addClass("is-active");
	});

	// Close the popup
	jQuery(document).on("click", ".bt_sst_modal_close", function () {
		jQuery("#bt_sst_manual_courier_popup").css('display', 'none');
		jQuery("#bt_sst_manual_courier_popup").removeClass("is-active");
	});

	// Save the courier
	jQuery(document).on('click', '#bt_sst_manual_courier_save', function (e) {
		e.preventDefault();

		// Validate the fields
		let isValid = true;
		let formFields = [
			'#bt_sst_manual_courier_company_name',
			'#bt_sst_manual_courier_region_coverage',
			'#bt_sst_manual_courier_company_url',
			'#bt_sst_manual_courier_tracking_url'
		];

		// Check if all fields have values
		formFields.forEach(function (selector) {
			let $field = jQuery(selector);
			if (!$field.val().trim()) {
				isValid = false;
				$field.addClass('bt_sst_error'); // Add error styling
			} else {
				$field.removeClass('bt_sst_error'); // Remove error styling
			}
		});

		// If not valid, show an alert and stop
		if (!isValid) {
			alert('All fields are required!');
			return;
		}
		// Add loading state
		const $saveButton = $('#bt_sst_manual_courier_save');
		$saveButton.prop('disabled', true).text('Saving...');
		// Gather form data
		var formData = {
			company_name: jQuery('#bt_sst_manual_courier_company_name').val(),
			region_coverage: jQuery('#bt_sst_manual_courier_region_coverage').val(),
			company_url: jQuery('#bt_sst_manual_courier_company_url').val(),
			tracking_url: jQuery('#bt_sst_manual_courier_tracking_url').val(),
			security: (typeof bt_sync_shipment_track_data !== 'undefined' ? (bt_sync_shipment_track_data.save_order_awb_nonce || bt_sync_shipment_track_data.settings_nonce) : ''),
			action: 'bt_sst_save_manul_coriure_name',
		};

		// Submit via AJAX
		jQuery.ajax({
			url: bt_sync_shipment_track_data.ajax_url,
			type: 'POST',
			data: formData,
			success: function (response) {
				if (response.success) {
					alert('Courier saved successfully!');
					jQuery('#bt_sst_manual_courier_popup').hide();
					location.reload();
				} else {
					alert('Error: ' + response.data.message);
				}
			},
			error: function (xhr, status, error) {
				$saveButton.prop('disabled', false).text('Save');
				alert('Request failed: ' + error);
			}
		});
	});

	jQuery(document).on('input', '.bt_sst_field input', function () {
		jQuery(this).removeClass('bt_sst_error');
	});

	function save_tracking_data(order_id, ele, company) {
		var nonce = bt_sync_shipment_track_data.show_st_popup;
		$.get(
			bt_sync_shipment_track_data.ajax_url,
			{ action: 'get_st_form_with_data', order_id: order_id, nonce: nonce },
			function (res) {
				if (company == "ship24") {
					$(ele).html("Add AWB No.");
					if (jQuery('#bt_sst_check_already_exist').length < 1) {
						$('#show_dialog').html(res.data);
					}
				} else {
					$('#show_dialog').html(res.data);
					$(ele).html("Update Tracking");
					var show_dialog = $("#show_dialog").dialog({
						autoOpen: false,
						height: 480,
						width: 380,
						modal: true,
					});
					show_dialog.dialog("open");
				}

				$(".ui-button-icon-only").html("");
				$(".ui-button-icon-only").append("<span class='ui-button-icon ui-icon ui-icon-closethick'></span>");

			}
		).fail(function (err) {
			$('.show_st_popup').html("edit");
			alert('Please try again.');
		});
	}

	function create_add_tracking_page() {
		var nonce = bt_sync_shipment_track_data.create_tracking_page;
		$.get(
			bt_sync_shipment_track_data.ajax_url,
			{ action: 'create_and_add_tracking_page', nonce: nonce },
			function (res) {
				$('#bt_sst_select_track_page').html('Create One');
				alert(res.message);
			}
		).fail(function (err) {
			alert('Please try again.');
		});
	}

	function hide_bt_sst_premium_notice() {
		$.get(
			bt_sync_shipment_track_data.ajax_url,
			{ action: 'api_call_hide_bt_sst_premium_notice' },
			function (res) {
				alert(res.message);
			}
		).fail(function (err) {
			alert('An error occured, please try again.');
		});
	}

	function getUrlVars() {
		var vars = [], hash;
		var hashes = window.location.href.slice(window.location.href.indexOf('?') + 1).split('&');
		for (var i = 0; i < hashes.length; i++) {
			hash = hashes[i].split('=');
			vars.push(hash[0]);
			vars[hash[0]] = hash[1];
		}
		return vars;
	}

	function api_test_connection() {
		
		var nonce = bt_sync_shipment_track_data.test_conn_nonce;
		$.get(
			bt_sync_shipment_track_data.ajax_url,
			{ action: 'api_call_for_test_connection', value: nonce },
			function (res) {
				$('#api_tc-m-content').html(res.message);
				$('#api_test_connection_modal').addClass('is-active');
				$('#api_test_connection_btn').removeClass('is-loading');

			}
		)
	}

	function api_test_connection_delh() {
		var nonce = bt_sync_shipment_track_data.test_conn_delhivery_nonce || bt_sync_shipment_track_data.test_conn_nonce;
		$.get(
			bt_sync_shipment_track_data.ajax_url,
			{ action: 'api_call_for_delhivery_test_connection', value: nonce },
			function (res) {
				$('#api_tc-m-content_delh').html(res.message);
				$('#api_test_connection_modal_delh').addClass('is-active');
				$('#api_test_connection_btn_delh').removeClass('is-loading');

			}
		)
	}
	function api_test_connection_fship() {
		// console.log(bt_sync_shipment_track_data.test_conn_nonce);		
		var nonce = bt_sync_shipment_track_data.test_conn_fship_nonce;
		console.log(nonce);
		$.get(
			bt_sync_shipment_track_data.ajax_url,
			{ action: 'api_call_for_fship_test_connection', value: nonce },
			function (res) {
				$('#api_tc-m-content_fship').html(res.message);
				$('#api_test_connection_modal_fship').addClass('is-active');
				$('#api_test_connection_btn_fship').removeClass('is-loading');

			}
		)
	}
	function api_test_connection_proship() {
		var nonce = bt_sync_shipment_track_data.test_conn_proship_nonce;
		$.get(
			bt_sync_shipment_track_data.ajax_url,
			{ action: 'api_call_for_proship_test_connection', value: nonce },
			function (res) {
				$('#api_tc-m-content_proship').html(res.message);
				$('#api_test_connection_modal_proship').addClass('is-active');
				$('#api_test_connection_btn_proship').removeClass('is-loading');
			}
		);
	}
	function api_test_connection_ekart() {
		// console.log(bt_sync_shipment_track_data.test_conn_nonce);		
		var nonce = bt_sync_shipment_track_data.test_conn_ekart_nonce;
		console.log(nonce);
		$.get(
			bt_sync_shipment_track_data.ajax_url,
			{ action: 'api_call_for_ekart_test_connection', value: nonce },
			function (res) {
				$('#api_tc-m-content_ekart').html(res.message);
				$('#api_test_connection_modal_ekart').addClass('is-active');
				$('#api_test_connection_btn_ekart').removeClass('is-loading');

			}
		)
	}
	function api_test_connection_ship24() {
		var nonce = bt_sync_shipment_track_data.test_conn_ship24_nonce || bt_sync_shipment_track_data.test_conn_nonce;
		$.get(
			bt_sync_shipment_track_data.ajax_url,
			{ action: 'api_call_for_ship24_test_connection', value: nonce },
			function (res) {
				$('#api_tc-m-content_ship24').html(res.message);
				$('#api_test_connection_modal_ship24').addClass('is-active');
				$('#api_test_connection_modal_ship24').css('display', 'flex');
				$('#api_test_connection_btn_ship24').removeClass('is-loading');

			}
		)
	}
	function api_test_connection_ithink() {
		var nonce = bt_sync_shipment_track_data.test_conn_ithink_nonce || bt_sync_shipment_track_data.test_conn_nonce;
		$.get(
			bt_sync_shipment_track_data.ajax_url,
			{ action: 'api_call_for_ithink_test_connection', value: nonce },
			function (res) {
				$('#api_tc-m-content_ithink').html(res.message);
				$('#api_test_connection_modal_ithink').addClass('is-active');
				$('#api_test_connection_modal_ithink').css('display', 'flex');
				$('#api_test_connection_btn_ithink').removeClass('is-loading');

			}
		)
	}
	function api_test_connection_shipway() {
		var nonce = bt_sync_shipment_track_data.test_conn_shipway_nonce;
		$.get(
			bt_sync_shipment_track_data.ajax_url,
			{ action: 'api_call_for_shipway_test_connection', value: nonce },
			function (res) {
				$('#api_tc-m-content_shipway').html(res.message);
				$('#api_test_connection_modal_shipway').addClass('is-active');
				$('#api_test_connection_modal_shipway').css('display', 'flex');
				$('#api_test_connection_btn_shipway').removeClass('is-loading');
			}
		)
	}
	function bt_st_show_info(info_text) {
		jQuery('#bt_notify_popup_content_title').text(info_text);
		jQuery('#bt_notify_popup').trigger("click");
	}
	function api_sync_order_status(ele, id) {
		var nonce = bt_sync_shipment_track_data.sync_order_nonce;
		jQuery('#sync_manual').addClass("disabled");
		jQuery('#bt_sync-box .spinner').addClass("is-active");
		$.get(
			bt_sync_shipment_track_data.ajax_url,
			{ action: 'api_call_for_sync_order_by_order_id', nonce: nonce, order_id: id },
			(res) => {
				$(ele).html("Sync Now");
				if (res.status) {
					// alert("done");
					jQuery('#add_awb_number').removeClass("disabled");
					jQuery('#bt_sync-box .spinner').removeClass("is-active");
					$('.bt-sync-tracking.order-' + id).html(res.data);
					bt_st_show_info("Tracking Synced.");
				}

			}
		).fail(function (err) {
			alert('An error occured, please try again.');
			$(ele).html("Sync Now");
			jQuery('#add_awb_number').removeClass("disabled");
			jQuery('#bt_sync-box .spinner').removeClass("is-active");
		});
	}



})(jQuery);

document.addEventListener('DOMContentLoaded', () => {
	// Functions to open and close a modal
	function openModal($el) {
		if ($el != null) {
			$el.classList.add('is-active');
		}
	}

	function closeModal($el) {
		if ($el != null) {
			$el.classList.remove('is-active');
		}
	}

	function closeAllModals() {
		(document.querySelectorAll('.modal') || []).forEach(($modal) => {
			closeModal($modal);
		});
	}

	document.addEventListener('click', function (event) {

		if (event.target.matches('.js-modal-trigger')) {
			const modal = event.target.dataset.target;
			const $target = document.getElementById(modal);
			openModal($target);
		}
		// if (event.target.matches('.modal-background')) {
		// 	const $target = event.target.closest('.modal');
		// 	closeModal($target);
		// }
		if (event.target.matches('.modal-close')) {
			const $target = event.target.closest('.modal');
			closeModal($target);
		}
		if (event.target.matches('.button')) {
			//const $target = event.target.closest('.modal');
			//closeModal($target);
		}
	}, false);


	// Add a click event on various child elements to close the parent modal
	(document.querySelectorAll('.modal-close, .modal-card-head .delete, .modal-card-foot.close') || []).forEach(($close) => {
		const $target = $close.closest('.modal');

		$close.addEventListener('click', () => {
			closeModal($target);
		});
	});

	// Add a keyboard event to close all modals
	document.addEventListener('keydown', (event) => {
		const e = event || window.event;
		if (e.keyCode === 27) { // Escape key
			closeAllModals();
		}
	});
});

(function ($) {

	$(document).on('click', '#api_test_connection_btn1', function (e) {
		e.preventDefault();
		$(this).addClass('is-loading');
		api_shipmozo_test_connection();
	});

	function api_shipmozo_test_connection() {
		var nonce = bt_sync_shipment_track_data.test_conn_nonce;
		$.get(
			bt_sync_shipment_track_data.ajax_url,
			{ action: 'api_call_for_shipmozo_test_connection', value: nonce },
			function (res) {
				$('#api_shipmozo_tc-m-content').html(res.message);
				$('#api_shipmozo_test_connection_modal').addClass('is-active');
				$('#api_test_connection_btn1').removeClass('is-loading');
			}
		)
	}

})(jQuery);


(function ($) {
	"use strict";

	$(document).on('click', '#api_nimbuspost_test_connection_btn', function (e) {
		e.preventDefault();
		$(this).addClass('is-loading');
		api_nimbuspost_test_connection();
	});

	function api_nimbuspost_test_connection() {
		var nonce = bt_sync_shipment_track_data.test_conn_nimbuspost_nonce || bt_sync_shipment_track_data.test_conn_nonce;
		// alert(bt_sync_shipment_track_data.ajax_url);
		// console.log(bt_sync_shipment_track_data.ajax_url);		

		$.get(
			bt_sync_shipment_track_data.ajax_url,
			{ action: 'api_check_for_nimbuspost_test_connection', value: nonce },
			function (res) {
				$('#api_nimbuspost_tc-m-content').html(res.message);
				$('#api_nimbuspost_test_connection_modal').addClass('is-active');
				$('#api_nimbuspost_test_connection_btn').removeClass('is-loading');
			}
		);
	}

})(jQuery);


(function ($) {
	"use strict";

	$(document).on('click', '#buy_credit_balance', function (e) {
		e.preventDefault();
		$(this).addClass('is-loading');
		buy_credit_balance();
	});

	function credit_balance_details() {
		var nonce = bt_sync_shipment_track_data.credit_balance_details_nonce || bt_sync_shipment_track_data.test_conn_nonce;
		$.get(
			bt_sync_shipment_track_data.ajax_url,
			{ action: 'credit_balance_details', value: nonce },
			function (res) {
				console.log(res);
				$('#bt_sms_credit_bal').html(res.data.credit_balance);
				$('#bt_sms_credit_consume').html(res.data.credit_consumed);
				$('#bt_sms_sent').html(res.data.sms_sent);
				$('#bt_sms_last_sent_time').html(res.data.last_sms_sent);
			}
		);
	}

	$(document).ready(function () {
		credit_balance_details();
	});

})(jQuery);

(function ($) {
	"use strict";
	$(document).on('click', '#register_get_api_key', function (e) {
		e.preventDefault();
		var checkbox1 = document.getElementById('checkbox1');
		var checkbox2 = document.getElementById('checkbox2');
		var mobile_no = document.getElementById('register_mobile_number').value;
		if (mobile_no === '') {
			alert('Please enter your mobile number to proceed.');
		}
		else {
			$(this).addClass('is-loading');
			register_get_api_key(mobile_no);
		}
	});

	function register_get_api_key(mobile_no) {
		var nonce = bt_sync_shipment_track_data.register_for_sms_nonce;
		$.get(
			bt_sync_shipment_track_data.ajax_url,
			{ action: 'register_for_sms', value: nonce, mobile_no: mobile_no },
			function (res) {

				$('#register_get_api_key').removeClass('is-loading');
				if (res.status) {
					$('#register_get_api_key_tc-m-content').html(res.message + " Reloading, please wait...");
					$('#register_get_api_key_test_connection_modal').addClass('is-active');
					setTimeout(() => {
						window.location.reload();
					}, 5000);

				} else {
					$('#register_get_api_key_tc-m-content').html(res.message);
					$('#register_get_api_key_test_connection_modal').addClass('is-active');
				}
			}
		);
	}

	$(document).on('click', '#get_sms_trial', function (e) {
		$('#get_sms_trial').addClass('is-loading');
		var selectValue = document.getElementById('myselect').value;
		var phoneNumber = document.getElementById('bt_sst_test_phone_otp').value;
		var nonce = bt_sync_shipment_track_data.get_sms_trial_nonce;
		$.get(
			bt_sync_shipment_track_data.ajax_url,
			{ action: 'get_sms_trial', value: nonce, phonenumber: phoneNumber, selectvalue: selectValue, via: 'sms' },
			function (res) {
				$('#get_sms_trial_tc-m-content').html(res.message);
				$('#get_sms_trial_test_connection_modal').addClass('is-active');
				$('#get_sms_trial').removeClass('is-loading');

			}
		);
	});

		$(document).on('click', '#get_whatsapp_trial', function (e) {
		$('#get_whatsapp_trial').addClass('is-loading');
		var selectValue = document.getElementById('myselect_whatsapp').value;
		var phoneNumber = document.getElementById('bt_otpfy_test_whatsapp_mobile').value;
		var nonce = bt_sync_shipment_track_data.get_sms_trial_nonce;
		$.get(
			bt_sync_shipment_track_data.ajax_url,
			{ action: 'get_sms_trial', value: nonce, phonenumber: phoneNumber, selectvalue: selectValue, via: 'whatsapp' },
			function (res) {
				$('#get_whatsapp_trial_tc-m-content').html(res.message);
				$('#get_whatsapp_trial_test_connection_modal').addClass('is-active');
				$('#get_whatsapp_trial').removeClass('is-loading');

			}
		);
	});

	$(document).on('click', '#bt_sst_test_email_send_btn', function (e) {
		$('#bt_sst_test_email_send_btn').addClass('is-loading');
		var bt_sst_test_email_event = document.getElementById('bt_sst_test_email_event').value;
		var bt_sst_test_email = document.getElementById('bt_sst_test_email').value;
		var nonce = bt_sync_shipment_track_data.get_sms_trial_nonce;
		$.ajax({
			url: bt_sync_shipment_track_data.ajax_url,
			method: 'GET',
			data: {
				action: 'get_bt_sst_email_trial',
				value: nonce,
				bt_sst_test_email: bt_sst_test_email,
				bt_sst_test_email_event: bt_sst_test_email_event
			},
			success: function (res) {
				$('#bt_sst_test_email_m_content').html(res.message);
				$('#bt_sst_test_email_modal').addClass('is-active');
				$('#bt_sst_test_email_send_btn').removeClass('is-loading');
			},
			error: function (xhr, status, error) {
				console.error('Error: ' + error);
				$('#bt_sst_test_email_m_content').html('An error occurred: ' + xhr.responseText);
				$('#bt_sst_test_email_modal').addClass('is-active');
				$('#bt_sst_test_email_send_btn').removeClass('is-loading');
			}
		});

	});

	$(document).on('submit', '#bt_buy_sms_form', function (e) {
		var qty = $('#bt_sms_input_credits_buy').val();
		if (qty < 1000) {
			e.preventDefault();
			alert("Minimum purchase of 1000 credits are required.");
		}

	});

	var pricing = [];
	$(document).on('click', '#bt_sms_buy_credits', function (e) {
		if (pricing.length > 0) return;
		$('#credits_pricing_table').append("<p>loading...</p>");
		var nonce = bt_sync_shipment_track_data.buy_credit_balance_nonce;
		$.get(
			bt_sync_shipment_track_data.ajax_url,
			{ action: 'buy_credit_balance',    nonce: nonce },
			function (res) {
				pricing = res.data;
				$('#credits_pricing_table').html("");
				pricing.forEach(e => {
					let p = '<td> Up to ' + e.maxQuantity + ' credits</td>' + '<td>₹' + e.rate + ' per credit</td>';
					$('#credits_pricing_table').append("<tr>" + p + "</tr>");
				});
				let p = '<td> Need more? </td>' + '<td>Custom Pricing</td>';
				$('#credits_pricing_table').append("<tr>" + p + "</tr>");
				$('#bt_sst_buy_credits_modal .is-overlay').hide();
				// alert(res.message);
			}
		).fail(function (err) {
			console.log(err);
		});
	})

	$(document).on('keyup', '#bt_sms_input_credits_buy', function (e) {
		var qty = $('#bt_sms_input_credits_buy').val();
		var rate = 0;
		for (let i = 0; i < pricing.length; i++) {
			var price = pricing[i];
			if (qty >= price.minQuantity && qty <= price.maxQuantity) {
				rate = price.rate;
				break;
			}
		}
		if (rate > 0) {
			var amt = Math.round(rate * qty * 100) / 100;
			var gst = Math.round(amt * 0.18 * 100) / 100;
			var total = Math.round((amt + gst) * 100) / 100;
			$('#bt_sms_price_per_credit').html(rate);
			$('#bt_sms_price_of_credit').html(amt);
			$('#bt_sms_total_gst_on_credits').html(gst);
			$('#bt_sms_total_credits_price_with_gst').html("<b>₹" + total + "</b>");
		} else {
			$('#bt_sms_price_per_credit').html('-');
			$('#bt_sms_price_of_credit').html('-');
			$('#bt_sms_total_gst_on_credits').html('-');
			$('#bt_sms_total_credits_price_with_gst').html("-");
		}

	});
})(jQuery);


(function ($) {
	//premium activation page
    $(document).on('click', '#bt_st_buy_premium_login_submit_btn', function (e) {
			e.preventDefault();
			
			var email = $('#bt_st_buy_premium_login_email').val();
			var password = $('#bt_st_buy_premium_login_password').val();
			if(email.trim()=="" || password.trim()==""){
				alert("Please enter your registered email/password to activate premium.");
				return;
			}
			$(this).addClass('is-loading');
			var nonce = $('#_wpnonce').val();
			check_user_for_premium_features(email, password, nonce);
		});

		function check_user_for_premium_features(user, password, nonce) {
			$.post(
				bt_sync_shipment_track_data.ajax_url,
				{ action: "check_user_data_for_premium_features", value: { "user": user, "password": password, "nonce": nonce } },
				function (abc) {
					$('#bt_st_buy_premium_login_submit_btn').removeClass('is-loading');
					if (abc.status) {
						$('#bt_st_buy_premium_login_message').html(abc.message);
						$('#bt_st_buy_premium_login_email').attr('disabled', 'disabled');
						$('#bt_st_buy_premium_login_password').attr('disabled', 'disabled');
						$('#bt_st_buy_premium_login_submit_btn').attr('disabled', 'disabled');
						$('#bt_st_buy_premium_login_message').removeClass('is-danger');
						$('#bt_st_buy_premium_login_message').addClass('is-success');
						$('#bt_st_buy_premium_login_panel').removeClass('is-danger');
						$('#bt_st_buy_premium_login_panel').addClass('is-success');
						$(".shipment-tracking_page_crb_carbon_fields_container_shipment_tracking #wpbody-content .carbon-theme-options>h2").html("Shipment Tracking - (Premium Version)");
					} else {
						$('#bt_st_buy_premium_login_message').html(abc.message);
						$('#bt_st_buy_premium_login_message').addClass('is-danger');
						$('#bt_st_buy_premium_login_message').removeClass('is-success');
						$('#bt_st_buy_premium_login_panel').addClass('is-danger');
						$('#bt_st_buy_premium_login_panel').removeClass('is-success');
						var free_msg = "Shipment Tracking - (Free Version) <a href='https://billing.bitss.tech/order.php?step=2&productGroup=5&product=612&paymentterm=12' target='_blank'>Upgrade now</a>";
						$(".shipment-tracking_page_crb_carbon_fields_container_shipment_tracking #wpbody-content .carbon-theme-options>h2").html(free_msg);
						//$(".shipment-tracking_page_crb_carbon_fields_container_shipment_tracking #wpbody-content .carbon-theme-options>h2").html("Shipment Tracking - (Free Version)");
					}
				}
			);
		}

		$(document).ready(()=>{
			var is_premium = bt_sync_shipment_track_data['is_premium_active'];
			
			if (is_premium['is_active'] == true) {
				$('#bt_st_buy_premium_login_email').val(is_premium['user']);
				$('#bt_st_buy_premium_login_email').attr('disabled', 'disabled');
				$('#bt_st_buy_premium_login_password').val("**********");
				$('#bt_st_buy_premium_login_password').attr('disabled', 'disabled');
				$('#bt_st_buy_premium_login_submit_btn').attr('disabled', 'disabled');
				$('#bt_st_buy_premium_login_message').text('Your premium license is active.');
				$('#bt_st_buy_premium_login_message').removeClass('is-danger');
				$('#bt_st_buy_premium_login_message').addClass('is-success');
				$('#bt_st_buy_premium_login_panel').removeClass('is-danger');
				$('#bt_st_buy_premium_login_panel').addClass('is-success');
				$(".shipment-tracking_page_crb_carbon_fields_container_shipment_tracking #wpbody-content .carbon-theme-options>h2").html("Shipment Tracking - (Premium Version)");
			}else{
				$('.bt_sst_is_premium_remove_container').html('');
			}
			

		});

		$(document).on('click', '#bt_sst_premium_remove', function (e) {
			e.preventDefault();
			$(this).addClass('is-loading');
			$.get(
				bt_sync_shipment_track_data.ajax_url,
				{ action: 'bt_remove_license' },
				function (res) {
					window.location.reload();
					console.log('License removed:', res);
				}
			).fail(function (err) {
				$(this).removeClass('is-loading');
				console.error('AJAX failed:', err);
			});
		});

	$(document).on('click', '#bt_sst_add_ekart_address', function (e) {
		e.preventDefault();
		const $button = $(this);
		$button.addClass('is-loading');

		$.get(
			bt_sync_shipment_track_data.ajax_url,
			{ action: 'bt_sst_get_ekart_adress_list' },
			function (res) {
				$button.removeClass('is-loading');

				let popupHtml = `
				<div id="ekart_address_popup" class="modal is-active">
				<div class="modal-background"></div>
				<div class="modal-card">
					<header class="modal-card-head">
					<p class="modal-card-title">Select Address</p>
					<button class="delete" aria-label="close" id="ekart_address_close"></button>
					</header>
					<section class="modal-card-body">
					<div class="field">
						<label class="label">Address</label>
						<div class="control">
						<div class="select is-fullwidth">
							<select id="ekart_address_select">
							<option value="">-- Select --</option>
							</select>
						</div>
						</div>
					</div>
					</section>
					<footer class="modal-card-foot">
					<button class="button is-light" id="ekart_address_close">Close</button>
					</footer>
				</div>
				</div>
				`;
				$('.address_popup_container').append(popupHtml);

				if (Array.isArray(res) && res.length > 0) {
					res.forEach(function(item){
						const alias = item.alias ? item.alias.toLowerCase() : '';
						$('#ekart_address_select').append(`<option value="${alias}">${item.alias}</option>`);
					});
				}

				$('#ekart_address_select').on('change', function(){
					const selectedAlias = $(this).val();
					if(selectedAlias){
						$('input[name="carbon_fields_compact_input[_bt_sst_ekart_pick_up_location]"]').val(selectedAlias);
						$('#ekart_address_popup').remove();
					}
				});

				$('#ekart_address_close').on('click', function(){
					$('#ekart_address_popup').remove();
				});

			}
		).fail(function (err) {
			$button.removeClass('is-loading');
			console.error('AJAX failed:', err);
		});
	});

  })(jQuery);